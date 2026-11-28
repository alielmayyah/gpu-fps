import { useMemo, useState } from 'react'
import { buyCardKey, buyOptions } from './buyCards'
import { applyCheckFps } from './checkfps'
import { GameChips, GameResults } from './Games'
import { availableGames, compareCardNames } from './results'
import { baseData, useApp, type Card, type GpuData } from './state'

const GPUs = [
  { id: 'gtx1050ti', cf: 'gtx-1050-ti', name: 'GTX 1050 Ti', vram: '4 GB', memory: 'GDDR5', power: '75 W', psu: '300 W', color: '#f3bf60', source: 'https://www.msi.com/Graphics-Card/geforce-gtx-1050-ti-4g-oc/Specification' },
  { id: 'rtx2070', cf: 'rtx-2070', name: 'RTX 2070', vram: '8 GB', memory: 'GDDR6', power: '175 W', psu: '550 W', color: '#6fddd6', source: 'https://www.nvidia.com/content/nvidiaGDC/zz/en_ZZ/geforce/graphics-cards/rtx-2070.html' },
  { id: 'rtx3070', cf: 'rtx-3070', name: 'RTX 3070', vram: '8 GB', memory: 'GDDR6', power: '220 W', psu: '650 W', color: '#91aaff', source: 'https://www.nvidia.com/en-us/geforce/graphics-cards/30-series/rtx-3070-3070ti/' },
  { id: 'rtx3080', cf: 'rtx-3080', name: 'RTX 3080', vram: '10 GB', memory: 'GDDR6X', power: '320 W', psu: '750 W', color: '#c5a1ff', source: 'https://www.nvidia.com/en-eu/geforce/graphics-cards/30-series/rtx-3080-3080ti/' },
  { id: 'rtx4070super', cf: 'rtx-4070-super', name: 'RTX 4070 Super', vram: '12 GB', memory: 'GDDR6X', power: '220 W', psu: '650 W', color: '#b7ee5b', source: 'https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4070-family/' },
] as const

const DEFAULT_KEYS = GPUs.map(buyCardKey)
const BASELINE_KEY = buyCardKey(GPUs[0])

function optionsFor(data: GpuData) {
  const savedCards = data.cards.filter(card => !card.temp)
  const options = buyOptions({ ...data, cards: savedCards })
  for (const gpu of GPUs) {
    const key = buyCardKey(gpu)
    const saved = savedCards.find(card => card.id === gpu.id)
      ?? savedCards.find(card => card.cf === gpu.cf)
      ?? baseData?.cards.find(card => card.id === gpu.id)
    if (saved) {
      const savedKey = buyCardKey(saved)
      if (savedKey !== key) options.delete(savedKey)
    }
    options.set(key, { ...gpu, ...saved, cf: gpu.cf, name: gpu.name, vram: gpu.vram, yours: key === BASELINE_KEY })
  }
  return options
}

function comparisonFor(data: GpuData, options: Map<string, Card>, keys: string[]) {
  const previews: Card[] = []
  const resolved = new Map<string, Card>()
  for (const key of new Set([BASELINE_KEY, ...keys])) {
    const card = options.get(key)
    if (!card) continue
    const existing = data.cards.find(saved => saved.id === card.id)
    const preview = existing && existing.cf !== card.cf ? { ...card, id: `comparison:${key}` } : card
    if (!existing || preview !== card) previews.push(preview)
    resolved.set(key, preview)
  }

  const baseline = resolved.get(BASELINE_KEY)!
  const cards = [...new Set(keys)].flatMap(key => resolved.get(key) ?? []).sort(compareCardNames)
  if (!previews.length) return { data, cards, baseline }

  const comparison = { ...data, games: structuredClone(data.games), cards: [...data.cards, ...previews] }
  applyCheckFps(comparison)
  return { data: comparison, cards, baseline }
}

function cardLabel(card: Card) {
  return card.vram && !/\d\s?GB/i.test(card.name) ? `${card.name} ${card.vram}` : card.name
}

function ManageGpus({ options, keys, onChange }: {
  options: Map<string, Card>; keys: string[]; onChange: (keys: string[]) => void
}) {
  const [query, setQuery] = useState('')
  const [choice, setChoice] = useState('')
  const selected = new Set(keys)
  const available = [...options]
    .filter(([key, card]) => !selected.has(key) && cardLabel(card).toLowerCase().includes(query.trim().toLowerCase()))
    .sort(([, a], [, b]) => compareCardNames(a, b))
  const picked = available.some(([key]) => key === choice) ? choice : ''

  return <details className="box mt-4">
    <summary className="cursor-pointer font-semibold">Manage GPUs ({selected.size})</summary>
    <form className="row items-end mt-3" onSubmit={event => {
      event.preventDefault()
      if (picked) {
        onChange([...keys, picked])
        setChoice('')
        setQuery('')
      }
    }}>
      <label className="fld">Search GPUs<input className="inp" type="search" value={query} placeholder="e.g. RTX 4060"
        onChange={event => setQuery(event.target.value)} /></label>
      <label className="fld min-w-0">GPU to add<select className="sel max-w-full" value={picked}
        onChange={event => setChoice(event.target.value)}>
        <option value="">{available.length ? 'Choose a GPU' : 'No GPUs match'}</option>
        {available.map(([key, card]) => <option key={key} value={key}>{cardLabel(card)}</option>)}
      </select></label>
      <button className="btn" type="submit" disabled={!picked}>Add GPU</button>
    </form>
    {!!selected.size && <ul className="row mt-3" aria-label="GPUs in this comparison">
      {[...selected].map(key => {
        const card = options.get(key)!
        return <li key={key}><button className="btn ghost sm" type="button" aria-label={`Remove ${cardLabel(card)}`}
          onClick={() => onChange(keys.filter(item => item !== key))}>{cardLabel(card)} <span aria-hidden="true">×</span></button></li>
      })}
    </ul>}
    <button className="btn ghost sm mt-3" type="button" onClick={() => {
      onChange(DEFAULT_KEYS)
      setChoice('')
      setQuery('')
    }}>Restore original five</button>
  </details>
}

function CardSpecs(card: Card) {
  const gpu = GPUs.find(item => item.cf === card.cf)
  if (!gpu) return null

  return <dl className="gpanel-specs">
    <div><dt>Memory type</dt><dd>{gpu.memory}</dd></div>
    <div><dt>Graphics card power</dt><dd>{gpu.power}</dd></div>
    <div><dt>Recommended PSU</dt><dd>{gpu.psu}</dd></div>
    <div><dt>Hardware ray tracing</dt><dd>{gpu.id === 'gtx1050ti' ? 'No' : 'Yes'}</dd></div>
    <div><dt>DLSS Super Resolution</dt><dd>{gpu.id === 'gtx1050ti' ? 'No' : 'Yes'}</dd></div>
    <div><dt>DLSS Frame Generation</dt><dd>{gpu.id === 'rtx4070super' ? 'Yes' : 'No'}</dd></div>
    <div><dt>Power and memory specs</dt><dd><a href={gpu.source} target="_blank" rel="noopener">{gpu.id === 'gtx1050ti' ? 'MSI' : 'NVIDIA'}</a></dd></div>
  </dl>
}

export function FiveCardComparison() {
  const data = useApp(state => state.data)
  const ui = useApp(state => state.ui)
  const updateUi = useApp(state => state.updateUi)
  const active = ui.tab === 'five-card-comparison'
  const options = useMemo(() => active && data ? optionsFor(data) : null, [active, data])
  const keys = ui.comparisonCards ?? DEFAULT_KEYS
  const comparison = useMemo(() => data && options ? comparisonFor(data, options, keys) : null, [data, options, keys])
  if (!comparison || !options) return null

  const games = availableGames(comparison.data, ui.q)
  const game = games.find(item => item.id === ui.game) ?? games[0]

  return <>
    <section className="sec pad pb-0"><div className="wrap">
      <h2 className="disp">GPU comparison</h2>
      <p className="lede">Pick a game and compare GPUs at every resolution and preset. FPS gains use your GTX 1050 Ti as the baseline.</p>
      <GameChips games={games} selectedId={game?.id} onSelect={item => updateUi({ game: item.id })} />
      <ManageGpus options={options} keys={keys.filter(key => options.has(key))} onChange={comparisonCards => updateUi({ comparisonCards })} />
      {!game && <p className="mute">No games match “{ui.q}”.</p>}
      {!comparison.cards.length && <p className="mute mt-3" role="status">Add a GPU to see its FPS.</p>}
    </div></section>
    {game && !!comparison.cards.length && <main>
      <GameResults data={comparison.data} game={game} ui={ui} comparison={comparison} cardDetails={CardSpecs} />
    </main>}
  </>
}
