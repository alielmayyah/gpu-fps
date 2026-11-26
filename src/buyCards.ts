import { checkFpsCards } from './checkfps'
import { currentCard } from './results'
import type { Card, GpuData, UiState } from './state'

const catalogCard = (gpu: NonNullable<ReturnType<typeof checkFpsCards.get>>): Card => ({
  id: gpu.slug,
  cf: gpu.slug,
  name: gpu.name,
  full: gpu.full,
  vram: gpu.vram ? `${gpu.vram} GB` : undefined,
})

export function buyCardKey(card: Card) {
  return card.cf ? `cf:${card.cf}` : `card:${card.id}`
}

export function buyOptions(data: GpuData) {
  const options = new Map([...checkFpsCards.values()].map(gpu => [`cf:${gpu.slug}`, catalogCard(gpu)]))
  for (const card of data.cards) options.set(buyCardKey(card), card)
  return options
}

export function resolveBuyCards(data: GpuData, ui: UiState) {
  const options = buyOptions(data)
  const own = currentCard(data)
  const target = data.cards.find(card => card.id === ui.up && card !== own)
  return {
    buying: (ui.buying && options.get(ui.buying)) || target,
    selling: (ui.selling && options.get(ui.selling)) || own,
    own,
    options,
  }
}
