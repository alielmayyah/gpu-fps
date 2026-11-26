import { z } from 'zod'
import { parseFps } from './results'
import { PRESET_SLOTS, RESOLUTIONS, type Card, type GpuData } from './state'

const text = z.string()
const number = z.number()
const scores = z.tuple([number, number, number])
const catalog = z.object({
  fetched: text,
  gpus: z.array(z.tuple([text, text, text, scores, number.nullable(), number])),
  games: z.array(z.tuple([text, text, number.nullable(), text.nullable(), number, number, number, number.nullable(), number.nullable()])),
  cpus: z.array(z.tuple([text, text, number, number])).min(1),
})

export function supportsCard(name?: string, full?: string, slug?: string) {
  const nvidia = /^\s*(nvidia|geforce|rtx|gtx|gt\b|titan|quadro)/i.test(name ?? '') || /nvidia|geforce/i.test(full ?? '')
  const rx9060Xt = /\brx[ -]+9060[ -]+xt\b/i
  return nvidia || [name, full, slug].some(value => value && rx9060Xt.test(value))
}

const raw = catalog.safeParse((window as Window & { CHECKFPS?: unknown }).CHECKFPS)
export const checkFps = raw.success ? {
  fetched: raw.data.fetched,
  gpus: raw.data.gpus.map(([slug, name, full, s, vram, laptop]) => ({ slug, name, full, s, vram, laptop }))
    .filter(gpu => supportsCard(gpu.name, gpu.full, gpu.slug)),
  games: raw.data.games.map(([slug, name, app, img, gw, cw, rec, cap, ceil], rank) => ({ slug, name, app, img, gw, cw, rec, cap, ceil, rank })),
  cpus: raw.data.cpus.map(([slug, name, sc, mc]) => ({ slug, name, sc, mc })),
} : null

type Catalog = NonNullable<typeof checkFps>
type GameScores = Catalog['games'][number]
type CpuScores = Catalog['cpus'][number]
type GpuScores = z.infer<typeof scores>

export const checkFpsGames = new Map(checkFps?.games.map(game => [game.slug, game]))
export const checkFpsCards = new Map(checkFps?.gpus.map(card => [card.slug, card]))
export const checkFpsPresets = ['low', 'medium', 'high', 'ultra'] as const

export function selectedCpu(pc: GpuData['pc']) {
  return checkFps?.cpus.find(cpu => cpu.slug === pc.cpuSlug)
    ?? checkFps?.cpus.find(cpu => cpu.slug === 'ryzen-7-5800x')
    ?? checkFps?.cpus[0]
}

export function selectedRam(pc: GpuData['pc']) {
  const gb = pc.ramGb || parseInt(pc.ram ?? '', 10) || 16
  return gb >= 32 ? 32 : gb >= 16 ? 16 : 8
}

export const scoresOf = (card: Card) => card.cfScores ?? (card.cf ? checkFpsCards.get(card.cf)?.s : undefined)
export const blankFps = () => ({ '1080p': [null, null, null, null], '1440p': [null, null, null, null], '4K': [null, null, null, null] })

const qualityScale = { ultra: 1, high: 1.3, medium: 1.7, low: 2.2 }
const ramScale = { 32: 1, 16: 0.97, 8: 0.85 }
const resolutionScale = [1, 0.88, 0.68]
const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)
const highScoreCurve = (score: number) => score * (1 + 1.08 * Math.max(0, score / 75 - 1))

export function calculateFps(game: GameScores, scores: GpuScores, cpu: CpuScores, resIndex: number, quality: typeof checkFpsPresets[number], ram: keyof typeof ramScale) {
  const reference = game.rec ?? 50
  const gpuScore = scores[resIndex]
  const relative = clamp(gpuScore / reference, 0, 3.5)
  const gpu = 1.2 * reference <= 75
    ? relative * (1 + 0.9 * Math.max(0, relative - 1.2))
    : highScoreCurve(clamp(gpuScore, 0, 3.5 * reference)) / highScoreCurve(reference)
  const cpuWeight = clamp((0.8 * cpu.sc + 0.2 * cpu.mc) / 70, 0, 1.5)
  const q = qualityScale[quality], memory = ramScale[ram], scale = resolutionScale[resIndex]
  let fps = Math.min(60 * (gpu * game.gw + cpuWeight * game.cw) * q * memory * scale, 60 * gpu * q * memory * scale)
  if (game.ceil && game.ceil > 0) {
    const boost = /x3d/i.test(cpu.name) ? 21 : 0
    const ceiling = game.ceil * Math.pow(Math.max(cpu.sc + boost + 0.1 * cpu.mc, 0) / 124.2, 1.05)
    if (ceiling > 0) fps = 1 / Math.pow(1 / Math.pow(fps, 5) + 1 / Math.pow(ceiling, 5), 0.2)
  }
  return clamp(Math.round(fps), 5, game.cap && game.cap > 0 ? Math.min(game.cap, 500) : 500)
}

export function applyCheckFps(data: GpuData) {
  const cpu = selectedCpu(data.pc)
  if (!cpu) return
  const ram = selectedRam(data.pc)
  for (const game of data.games) {
    const model = game.cf ? checkFpsGames.get(game.cf) : undefined
    for (const card of data.cards) {
      const scores = scoresOf(card)
      if (!scores) continue
      const byResolution = game.fps[card.id] ??= blankFps()
      RESOLUTIONS.forEach((resolution, index) => {
        const cells = byResolution[resolution] ??= [null, null, null, null]
        for (const preset of PRESET_SLOTS) {
          const cell = cells[preset]
          if (model) {
            if (cell != null && parseFps(cell)?.k === 'u') continue
            const estimate = calculateFps(model, scores, cpu, index, checkFpsPresets[preset], ram)
            const value = game.cfCap ? Math.min(estimate, game.cfCap) : estimate
            const cap = game.cfCap || model.cap
            cells[preset] = `${value}${(cap && value >= cap) || value >= 500 ? '+' : ''}c`
            continue
          }
          if (cell != null) continue
          let closest: { distance: number; score: number; fps: NonNullable<ReturnType<typeof parseFps>> } | undefined
          for (const other of data.cards) {
            if (other === card) continue
            const otherScore = scoresOf(other)?.[index]
            const fps = parseFps(game.fps[other.id]?.[resolution]?.[preset])
            if (!otherScore || !fps) continue
            const distance = Math.abs(Math.log(otherScore / scores[index]))
            if (!closest || distance < closest.distance) closest = { distance, score: otherScore, fps }
          }
          if (closest) {
            const estimate = Math.round(closest.fps.v * scores[index] / closest.score)
            const capped = closest.fps.l.includes('+') && estimate >= closest.fps.v
            cells[preset] = `${capped ? closest.fps.l.replace(/[–-].*/, '') : estimate}r`
          }
        }
      })
    }
  }
}
