import { create } from 'zustand'
import { z } from 'zod'

export const RESOLUTIONS = ['1080p', '1440p', '4K'] as const
export const PRESETS = ['Low', 'Medium', 'High', 'Highest'] as const
export const PRESET_SLOTS = [0, 1, 2, 3] as const
export const TABS = ['my-gpu', 'upgrade', 'buy', 'compare', 'five-card-comparison', 'games', 'table', 'overview', 'add', 'pc', 'edit', 'notes'] as const

const resolution = z.enum(RESOLUTIONS)
const preset = z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
const text = z.string()
const sources = z.array(z.tuple([text, text]))
const id = text.min(1)
const namedItem = z.looseObject({ id, name: text.min(1), cf: text.optional(), sources: sources.optional(), note: text.optional() })
const card = namedItem.extend({
  vram: text.optional(),
  color: text.optional(),
  full: text.optional(),
  yours: z.boolean().optional(),
  temp: z.boolean().optional(),
  cfScores: z.tuple([z.number(), z.number(), z.number()]).optional(),
})
const fpsArray = z.array(z.union([text, z.number()]).nullable())
const fpsByResolution = z.partialRecord(resolution, fpsArray)
const game = namedItem.extend({
  presets: z.array(text),
  steamApp: z.union([text, z.number()]).nullish(),
  sub: text.optional(),
  img: text.nullish(),
  poster: z.boolean().optional(),
  posterCss: text.optional(),
  bannerCss: text.optional(),
  notes: z.array(text).optional(),
  sourceNote: text.optional(),
  cfCap: z.number().nullish(),
  fps: z.record(text, fpsByResolution).default({}),
})
const pc = z.looseObject({ cpu: text.optional(), cpuSlug: text.optional(), ram: text.optional(), ramGb: z.number().optional() })
const gpuData = z.looseObject({
  cards: z.array(card).min(1),
  games: z.array(game).min(1),
  pc: pc.default({}),
  deleted: z.array(text).optional(),
  tags: z.record(text, text).optional(),
})

const uiSchema = z.object({
  res: resolution.default('1080p'),
  pre: preset.default(2),
  hide: z.boolean().default(false),
  off: z.record(text, z.boolean()).default({}),
  tres: z.union([resolution, z.literal('all')]).default('all'),
  tpre: z.union([preset, z.literal('all')]).default(2),
  tab: z.enum([...TABS, 'prices']).default('upgrade'),
  game: id.nullish(),
  comparisonCards: z.array(id).optional(),
  q: text.default(''),
  sort: z.object({ col: text, dir: z.union([z.literal(-1), z.literal(1)]) }).nullable().default(null),
  A: id.nullable().default(null),
  B: id.nullable().default(null),
  tgt: z.number().positive().default(60),
  up: id.nullable().default(null),
  upCf: id.nullish(),
  ures: z.union([resolution, z.literal('all')]).default('all'),
  gsort: z.enum(['fps', 'fpsd', 'price', 'name']).default('fps'),
  csort: z.enum(['name', 'speed', 'price']).optional(),
  buying: id.nullable().default(null),
  selling: id.nullable().default(null),
})

export type Card = z.infer<typeof card>
export type Game = z.infer<typeof game>
export type GpuData = z.infer<typeof gpuData>
export type Resolution = z.infer<typeof resolution>
export type Preset = z.infer<typeof preset>
export type UiState = z.infer<typeof uiSchema>

export const DATA_KEY = 'gpufps-data-v1'
const UI_KEY = 'gpufps-ui-v2'

function readStorage(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null')
  } catch {
    return null
  }
}

export function validateData(value: unknown): GpuData | null {
  const result = gpuData.safeParse(value)
  return result.success ? result.data : null
}

export function importData(contents: string): GpuData {
  const dataText = contents.replace(/^\s*\/\/.*$/gm, '').trim()
    .replace(/^window\.GPU_DATA\s*=\s*/, '').replace(/;\s*$/, '')
  return gpuData.parse(JSON.parse(dataText))
}

export const baseData = validateData((window as Window & { GPU_DATA?: unknown }).GPU_DATA)
export const loadSavedData = () => validateData(readStorage(DATA_KEY))
const initialUi = uiSchema.safeParse(readStorage(UI_KEY))

interface AppState {
  data: GpuData | null
  ui: UiState
  priceRevision: number
  publishData: (data: GpuData) => void
  updateUi: (patch: Partial<UiState>, persist?: boolean) => void
  pricesChanged: () => void
}

export const useApp = create<AppState>((set, get) => ({
  data: baseData,
  ui: initialUi.success ? { ...initialUi.data, q: '' } : uiSchema.parse({}),
  priceRevision: 0,
  publishData: data => set({ data: structuredClone(data) }),
  updateUi: (patch, persist = true) => {
    const ui = { ...get().ui, ...patch }
    set({ ui })
    if (persist) {
      const { q, ...saved } = ui
      try {
        localStorage.setItem(UI_KEY, JSON.stringify(saved))
      } catch {
        // The comparison still works when storage is unavailable.
      }
    }
  },
  pricesChanged: () => set(state => ({ priceRevision: state.priceRevision + 1 })),
}))
