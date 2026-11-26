import { appActions } from './main.js'
import { Fragment, useDeferredValue, useMemo, useState } from 'react'
import { calculateFps, checkFps, checkFpsGames, scoresOf, selectedCpu, selectedRam } from './checkfps'
import { CardBadge, CardPhotoBadge, CardTile, FpsValue, GameArt, Icon, fpsClass, fullCardName } from './ResultComponents'
import { compareCardNames, currentCard, fpsAt, geometricMean, percentChange, resolutionLabel, sourcePrefix } from './results'
import { PRESETS, PRESET_SLOTS, RESOLUTIONS, useApp, type Card, type Game, type GpuData, type Resolution, type UiState } from './state'
import { priceFrom } from './prices'

const SORTS = [['name', 'Name'], ['speed', 'Speed'], ['price', 'Price']] as const
const RESOLUTION_FILTERS = ['all', ...RESOLUTIONS] as const
const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
const modelScore = (card: Card) => {
  const scores = scoresOf(card)
  return scores ? scores[0] + scores[1] : -1
}

function speedAgainstCurrent(data: GpuData, card: Card) {
  const cpu = selectedCpu(data.pc), ram = selectedRam(data.pc)
  const currentScores = scoresOf(currentCard(data)), scores = scoresOf(card)
  if (!cpu || !currentScores || !scores || !checkFps) return null
  const selected = data.games.flatMap(game => game.cf ? checkFpsGames.get(game.cf) ?? [] : [])
  const games = selected.length ? selected : checkFps.games.slice(0, 20)
  return geometricMean(games.map(game => calculateFps(game, scores, cpu, 0, 'high', ram) / calculateFps(game, currentScores, cpu, 0, 'high', ram)))
}

type PickerItem = { card: Card; saved: boolean }

function CardPicker({ data, target, own, isTarget, laptops, sort }: {
  data: GpuData; target: Card | undefined; own: Card; isTarget: boolean; laptops: boolean; sort: NonNullable<UiState['csort']>
}) {
  const [query, setQuery] = useState('')
  const deferred = useDeferredValue(query)
  const priceRevision = useApp(state => state.priceRevision)
  const options = useMemo(() => {
    const q = deferred.trim()
    const includeLaptops = laptops || /lap|mobile/i.test(q)
    const qWords = normalize(q).split(' ').filter(Boolean)
    const qPrefix = qWords.join('')
    const catalog: PickerItem[] = (checkFps?.gpus ?? [])
      .filter(gpu => (includeLaptops || !gpu.laptop) && !data.cards.some(card => card.cf === gpu.slug))
      .map(gpu => ({ saved: false, card: { id: gpu.slug, name: gpu.name, full: gpu.full, cf: gpu.slug, vram: gpu.vram ? `${gpu.vram} GB` : '' } }))
    const matches = [...data.cards.map(card => ({ card, saved: true })), ...catalog].filter(({ card }) => {
      const name = normalize(`${card.name} ${fullCardName(card)} ${card.cf ?? ''}`)
      const compact = name.replaceAll(' ', '')
      return qWords.every(word => name.includes(word) || compact.includes(word))
    })
    const bySpeed = (a: Card, b: Card) => modelScore(b) - modelScore(a)
    const foundPrices = new Map(matches.map(({ card }) => [card.id, priceFrom(card.name) as number | null]))
    const byPrice = (a: Card, b: Card) => (foundPrices.get(a.id) ?? Infinity) - (foundPrices.get(b.id) ?? Infinity)
    const bySort = sort === 'speed' ? bySpeed : sort === 'price' ? (a: Card, b: Card) => byPrice(a, b) || bySpeed(a, b) : compareCardNames
    const prefix = (card: Card) => q ? Number(normalize(card.name).replaceAll(' ', '').startsWith(qPrefix)) : 0
    matches.sort((a, b) => prefix(b.card) - prefix(a.card) || Number(b.saved) - Number(a.saved)
      || (a.saved && b.saved || !q && sort !== 'name' ? bySort(a.card, b.card) : bySpeed(a.card, b.card)))
    const displayed = matches.slice(0, q ? 40 : 12).map(item => ({
      ...item, price: foundPrices.get(item.card.id), speed: isTarget && item.card !== own ? speedAgainstCurrent(data, item.card) : null,
    }))
    return { q, displayed, remaining: matches.length - displayed.length }
  }, [data, deferred, isTarget, laptops, own, priceRevision, sort])
  const picked = isTarget ? target : own
  const label = isTarget ? 'Card you want' : 'Your card'
  const searchLabel = isTarget ? 'Search for the card you want to buy' : 'Search for the card you have'

  return <div className="box upstep">
    <div className="addhead"><h4><span className="upn">{isTarget ? '2' : '1'}</span>{label}</h4>
      <span className="upchosen">{picked ? <><CardBadge card={{ ...picked, color: undefined }} />{picked.name}{picked.vram && <small> {picked.vram}</small>}</> : <small>Pick a card</small>}</span>
    </div>
    <label className="sbox"><Icon name="search" /><input className="search inp-wide" type="search" aria-label={searchLabel} autoComplete="off"
      placeholder={isTarget ? 'Search, e.g. RTX 4060, RTX 5070' : 'Search, e.g. GTX 1050 Ti'}
      value={query} onChange={event => setQuery(event.target.value)} /></label>
    <div className="cfres uplist" role="list">
      {options.displayed.map(({ card, saved, price, speed }) => {
        const selected = saved && card === picked
        const isOwn = saved && card === own
        return <div className={`cfi${selected ? ' in' : ''}`} key={`${saved ? 'list' : 'catalog'}:${card.id}`} role="listitem">
          <CardPhotoBadge card={card} /><span className="nm">{fullCardName(card)}<small>
            {card.vram}{card.vram && (speed || saved) ? ' · ' : ''}
            {speed ? <><b>{speed.toFixed(1)}×</b> your {own.name}</> : saved && 'on your list'}
            {!!price && <> · <b className="pfrom">from {Math.round(price).toLocaleString('en-GB')} EGP</b></>}
          </small></span>
          {selected || isTarget && isOwn ? <span className="mute sm">{isOwn ? 'yours' : 'picked'}</span>
            : <button type="button" className="btn sm" onClick={() => {
              setQuery('')
              appActions?.upPick(isTarget ? 't' : 'y', `${saved ? 'd' : 'c'}:${card.id}`)
            }}>Pick</button>}
        </div>
      })}
      {!options.displayed.length && <div className="empty"><Icon name="search" /><p>No card matches “{options.q}”.</p></div>}
      {options.remaining > 0 && <p className="mute more">{options.remaining} more. {options.q ? 'Keep typing to narrow it down.' : 'Type to search them all.'}</p>}
    </div>
  </div>
}

function UpgradeResults({ data, ui, own, target }: { data: GpuData; ui: UiState; own: Card; target: Card }) {
  const updateUi = useApp(state => state.updateUi)
  const activeResolutions = ui.ures === 'all' ? RESOLUTIONS : [ui.ures]
  const fps = (game: Game, card: Card, resolution: Resolution, preset: typeof PRESET_SLOTS[number]) => fpsAt(game, card, resolution, preset, ui.hide)
  const ratio = (games: Game[], resolutions: readonly Resolution[]) => geometricMean(games.flatMap(game => resolutions.flatMap(resolution =>
    PRESET_SLOTS.flatMap(preset => {
      const previous = fps(game, own, resolution, preset), next = fps(game, target, resolution, preset)
      return previous && next ? [next.v / previous.v] : []
    }),
  )))
  const at60 = (card: Card, resolution: Resolution) => data.games.filter(game => (fps(game, card, resolution, 2)?.v ?? 0) >= 60).length

  return <>
    <div className="cmphead"><CardTile card={own} label="Your card" /><span className="vsx"><Icon name="arrow" /></span><CardTile card={target} label="Card you want" /></div>
    <p className="mute uplede">The <b style={{ color: target.color }}>{target.name}</b> against your <b style={{ color: own.color }}>{own.name}</b>.
      The averages use all four presets across {data.games.length} games with your {selectedCpu(data.pc)?.name ?? 'CPU'} and {selectedRam(data.pc)} GB RAM.</p>
    <div className="upstats">{RESOLUTIONS.map(resolution => {
      const gain = ratio(data.games, [resolution])
      return <div className="upstat" key={resolution}><small>{resolutionLabel(resolution)}</small>
        <b style={{ color: target.color }}>{gain ? `${gain.toFixed(2)}×` : '–'}</b>
        <span>{gain ? `${percentChange(gain)} frames` : 'No figures for both cards'}</span>
        <span>60+ FPS at High {at60(own, resolution)} → <em>{at60(target, resolution)}</em> of {data.games.length} games</span>
      </div>
    })}</div>
    <div className="row mt-4">
      <span className="seg" role="group" aria-label="Upgrade resolution">{RESOLUTION_FILTERS.map(res => <button key={res} type="button"
        aria-pressed={res === ui.ures} onClick={() => updateUi({ ures: res })}>{res === 'all' ? 'All resolutions' : resolutionLabel(res)}</button>)}</span>
      <button className="btn ghost sm" type="button" onClick={() => { appActions?.compareUpgrade() }}>
        <Icon name="compare" />Open in Compare
      </button>
    </div>
    <div className="mtw"><table className="mt upg">
      <thead><tr><th>Game</th><th>Gain</th>{activeResolutions.map(res => <Fragment key={res}><th className="gap" />
        {PRESETS.map(preset => <th key={preset}><small>{res}</small>{preset}</th>)}
      </Fragment>)}</tr></thead>
      <tbody>{data.games.map(game => {
        const gain = ratio([game], activeResolutions)
        return <tr key={game.id}>
          <td className="gn"><a href={`#${encodeURIComponent(game.id)}`}><GameArt game={game} className="th-img" /><span>
            <span>{game.name}</span><small>{game.presets.join(' · ')}</small></span></a></td>
          <td className="rs ugain" style={{ color: gain == null ? 'var(--mute)' : gain >= 1 ? target.color : own.color }}>{gain == null ? '–' : percentChange(gain)}</td>
          {activeResolutions.map(res => <Fragment key={res}><td className="gap" />
            {PRESET_SLOTS.map(preset => {
              const current = fps(game, own, res, preset), next = fps(game, target, res, preset)
              if (!current && !next) return <td className="c-x" key={preset}>—</td>
              const from = current ? sourcePrefix(current) + current.l : 'no figure'
              const to = next ? sourcePrefix(next) + next.l + ' FPS' : 'no figure'
              return <td className={`v ${fpsClass(next)}`} key={preset}
                data-tip={`${game.name} · ${resolutionLabel(res)} ${game.presets[preset] || PRESETS[preset]} — ${own.name}: ${from} → ${target.name}: ${to}`}>
                <small><FpsValue fps={current} /> →</small><FpsValue fps={next} />
              </td>
            })}
          </Fragment>)}
        </tr>
      })}</tbody>
    </table></div>
    <div className="legend"><span>Small number for your current card. Large number for the new card.</span><span><i className="z0" />under 30 FPS</span>
      <span><i className="z1" />30–59</span><span><i className="z2" />60–119</span><span><i className="z3" />120+</span><span><i className="c-d bg-[#333]" />derived</span></div>
    <div className="upnext"><div className="nextbox"><div className="nxt"><Icon name="buy" /><span><b>Ready to buy the {target.name}?</b>
      <span>Shop links, live prices, GBP ⇄ EGP, and what your {own.name} sells for.</span></span></div>
      <span className="btns">{target.temp && <button className="btn ghost lg" type="button"
        onClick={() => { appActions?.keepUpgradeCard() }}><Icon name="add" />Add to my cards</button>}
        <button className="btn lg" type="button" data-go="buy" data-use-upgrade="">Find prices for the {target.name}<Icon name="arrow" /></button>
      </span>
    </div></div>
  </>
}

export function Upgrade() {
  const data = useApp(state => state.data)
  const ui = useApp(state => state.ui)
  const updateUi = useApp(state => state.updateUi)
  const [laptops, setLaptops] = useState(false)
  if (!data || ui.tab !== 'upgrade') return null
  const own = currentCard(data)
  const target = data.cards.find(card => card.id === ui.up && card !== own)
  const sort = ui.csort ?? 'name'
  return <>
    <h2 className="disp">Upgrade</h2>
    <p className="lede">Pick the card you have and the card you're thinking of buying to see how much faster it is at 1080p, 1440p and 4K.</p>
    <div className="row upopts"><span className="fld-in">Sort cards by<span className="seg" role="group" aria-label="Sort cards">
      {SORTS.map(([key, label]) => <button key={key} type="button" aria-pressed={sort === key} onClick={() => updateUi({ csort: key })}>{label}</button>)}
    </span></span><label className="chk"><input type="checkbox" checked={laptops} onChange={event => setLaptops(event.target.checked)} /> Include laptop GPUs</label></div>
    <div className="upsteps">{[false, true].map(isTarget => <CardPicker key={Number(isTarget)} data={data} target={target} own={own}
      isTarget={isTarget} laptops={laptops} sort={sort} />)}</div>
    <h3><span className="upn">3</span>How much faster</h3>
    {target ? <UpgradeResults data={data} ui={ui} own={own} target={target} />
      : <div className="empty"><Icon name="gpu" /><p>Pick a card in step 2 to see how much faster it is.</p></div>}
  </>
}
