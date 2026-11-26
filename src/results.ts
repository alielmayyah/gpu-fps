import { PRESETS, type Card, type Game, type GpuData, type Preset, type Resolution, type UiState } from './state'

export const SOURCE_TAGS: Record<string, string> = {
  c: 'CheckFPS', m: 'Measured', e: 'Estimate', i: 'Interpolated', s: 'Pixel-scaled',
  r: 'Ratio-scaled', a: 'Assumed', u: 'Your measurement',
}

export function parseFps(cell: string | number | null | undefined) {
  if (cell == null || cell === '') return null
  const raw = String(cell)
  const tagged = /[a-z]$/.test(raw)
  const k = tagged ? raw.slice(-1) : 'u'
  const l = tagged ? raw.slice(0, -1) : raw
  const figures = l.replace(/\+/g, '').split(/[–-]/).map(parseFloat).filter(Number.isFinite)
  if (!figures.length) return null
  return { l, k, v: figures.reduce((sum, fps) => sum + fps, 0) / figures.length, der: 'isra'.includes(k) }
}

export type Fps = NonNullable<ReturnType<typeof parseFps>>
export const fpsAt = (game: Game, card: Card, resolution: Resolution, preset: Preset, hideDerived: boolean) => {
  const fps = parseFps(game.fps?.[card.id]?.[resolution]?.[preset])
  return hideDerived && fps?.der ? null : fps
}
export const fpsZone = (value: number) => value < 30 ? 'z0' : value < 60 ? 'z1' : value < 120 ? 'z2' : 'z3'
export const resolutionLabel = (r: Resolution) => r === '1440p' ? '1440p (2K)' : r
export const sourcePrefix = (fps: Fps) => fps.k === 'm' || fps.k === 'u' ? '' : '~'
export const currentCard = (data: GpuData) => data.cards.find(card => card.yours) ?? data.cards[0]
export const geometricMean = (values: number[]) => values.length
  ? Math.exp(values.reduce((sum, value) => sum + Math.log(value), 0) / values.length) : null
export const percentChange = (ratio: number) => `${ratio >= 1 ? '+' : ''}${Math.round((ratio - 1) * 100)}%`
export const availableGames = (data: GpuData, query: string) => {
  const search = query.trim().toLowerCase()
  return search ? data.games.filter(game => game.name.toLowerCase().includes(search)) : data.games
}
export const safeLink = (url: string | null | undefined) => /^https?:\/\/[^\s"'<>]+$/i.test(url ?? '') ? url! : undefined
export const steamArt = (app: number | string, file: string) => `https://cdn.cloudflare.steamstatic.com/steam/apps/${encodeURIComponent(app)}/${file}`

export function compareCardNames(a: Pick<Card, 'name'>, b: Pick<Card, 'name'>) {
  const key = (name: string) => {
    const family = /^\s*titan/i.test(name) ? 4 : /^\s*rtx/i.test(name) ? 3 : /^\s*gtx/i.test(name) ? 2 : /^\s*gt\b/i.test(name) ? 1 : 5
    const model = Number(name.match(/\d{3,4}/)?.[0] ?? 0)
    const variant = /ti\s*super/i.test(name) ? 3 : /super/i.test(name) ? 2 : /\bti\b/i.test(name) ? 1 : 0
    return [family, model, variant] as const
  }
  const [familyA, modelA, variantA] = key(a.name)
  const [familyB, modelB, variantB] = key(b.name)
  return familyA - familyB || modelA - modelB || variantA - variantB || a.name.toLowerCase().localeCompare(b.name.toLowerCase())
}

export function visibleCards(data: GpuData, ui: UiState) {
  const own = currentCard(data)
  return [own, ...data.cards.filter(card => card !== own && !ui.off[card.id]).sort(compareCardNames)]
}

export function fpsDescription(data: GpuData, game: Game, card: Card, resolution: Resolution, preset: Preset, fps: Fps | null) {
  const source = fps && (data.tags?.[fps.k] ?? SOURCE_TAGS[fps.k] ?? fps.k)
  const detail = fps ? `${sourcePrefix(fps)}${fps.l} FPS · ${source}` : 'no figure'
  return `${card.name} · ${game.name} · ${resolutionLabel(resolution)} ${game.presets[preset] || PRESETS[preset]} — ${detail}`
}
