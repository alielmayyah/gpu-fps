import { Fragment, useEffect, useMemo, useState, type ReactNode } from 'react'
import { CardBadge, FpsLegend, FpsValue, GameArt, Icon, fpsClass } from './ResultComponents'
import { availableGames, currentCard, fpsAt, fpsDescription, safeLink, steamArt, visibleCards } from './results'
import { PRESETS, PRESET_SLOTS, RESOLUTIONS, useApp, type Card, type Game, type GpuData, type UiState } from './state'
import { getLowest, priceFrom } from './prices'
import { checkFpsGames, selectedCpu, selectedRam } from './checkfps'

const GAME_SORTS = [
  ['fps', 'FPS low → high'], ['fpsd', 'FPS high → low'], ['price', 'Price low → high'], ['name', 'Name'],
] as const

export function GameChips({ games, selectedId, onSelect, children }: {
  games: readonly Game[]
  selectedId: string | null | undefined
  onSelect: (game: Game) => void
  children?: ReactNode
}) {
  return <div className="gchips">
    {games.map(item => <button key={item.id} type="button" aria-pressed={item.id === selectedId} onClick={() => onSelect(item)}>
      <GameArt game={item} />{item.name}
    </button>)}
    {children}
  </div>
}

export function GamePicker() {
  const data = useApp(state => state.data)
  const { game, q } = useApp(state => state.ui)
  const updateUi = useApp(state => state.updateUi)
  if (!data) return null
  return <GameChips games={availableGames(data, q)} selectedId={game} onSelect={item => {
    updateUi({ game: item.id })
    history.replaceState(null, '', '#' + encodeURIComponent(item.id))
  }}>
    <button type="button" className="addchip" data-go="add">+ Add a game</button>
  </GameChips>
}

type Lowest = Awaited<ReturnType<typeof getLowest>>

function PriceBadge({ card }: { card: Card }) {
  const { id, name, vram } = card
  const key = JSON.stringify([id, name, vram])
  const [state, setState] = useState<{ key: string; result: Lowest }>()
  const price = state?.key === key ? state.result : undefined
  useEffect(() => {
    let active = true
    const show = (result: Lowest) => { if (active) setState({ key, result }) }
    void getLowest({ id, name, vram }).then(show, () => show({ supported: true, offers: null }))
    return () => { active = false }
  }, [key, id, name, vram])

  if (price?.supported === false) return null
  return <div className="gprice">
    {!price ? <span className="lp-wait"><span className="spin" aria-hidden="true" />Checking new and used prices…</span>
      : !price.offers ? <span className="lp-none"><Icon name="tag" />Price unavailable</span>
      : (['new', 'used'] as const).map(kind => {
        const offer = price.offers?.[kind]
        const href = safeLink(offer?.url)
        if (!offer || !href) return <span className="lp-none" key={kind}><Icon name="tag" />No {kind} listing found</span>
        return <a className={`lp${kind === 'used' ? ' used' : ''}${offer.unverified ? ' unverified' : ''}`}
          key={kind} href={href} target="_blank" rel="noopener" title={offer.title}>
          <Icon name="tag" /><span>{kind === 'used' ? 'Used' : 'New'}{offer.unverified ? ' listed at ' : ' from '}<b>{offer.price}</b>
            {offer.converted && <> <em>≈ {offer.converted}</em></>}</span><small>{offer.shop}</small>
        </a>
      })}
  </div>
}

function GamePanel({ data, game, card, own, hide, children }: {
  data: GpuData; game: Game; card: Card; own: Card; hide: boolean; children?: ReactNode
}) {
  return <div className="box gpanel">
    <h5><CardBadge card={card} /><span className="h5n">{card.name} {!/\d\s?GB/i.test(card.name) && <span className="mute">{card.vram}</span>}</span>
      <small>{card === own ? 'yours' : '× = vs yours'}</small></h5>
    <PriceBadge card={card} />
    <div className="hm">
      <span />
      {PRESET_SLOTS.map(slot => <span className="h" key={slot}>{game.presets[slot] ?? PRESETS[slot]}</span>)}
      {RESOLUTIONS.map(resolution => <Fragment key={resolution}>
        <span className="rl">{resolution === '1440p' ? '2K' : resolution === '1080p' ? '1080' : '4K'}</span>
        {PRESET_SLOTS.map(slot => {
          const fps = fpsAt(game, card, resolution, slot, hide)
          const baseline = card === own ? null : fpsAt(game, own, resolution, slot, hide)
          return <div className={`hc ${fpsClass(fps)}`} key={slot}
            data-tip={fps ? fpsDescription(data, game, card, resolution, slot, fps) : undefined}>
            <b className="num"><FpsValue fps={fps} /></b>
            {fps && baseline && <small>{(fps.v / baseline.v).toFixed(1)}×</small>}
          </div>
        })}
      </Fragment>)}
    </div>
    {children}
  </div>
}

function SourceLinks({ sources }: { sources: [string, string][] }) {
  return sources.map(([label, url], index) => <Fragment key={index}>
    {index > 0 && ' · '}
    {safeLink(url) ? <a href={url} target="_blank" rel="noopener">{label}</a> : label}
  </Fragment>)
}

export function GameResults({ data, game, ui, comparison, cardDetails }: {
  data: GpuData
  game: Game
  ui: UiState
  comparison?: { cards: readonly Card[]; baseline: Card }
  cardDetails?: (card: Card) => ReactNode
}) {
  const updateUi = useApp(state => state.updateUi)
  const priceRevision = useApp(state => ui.gsort === 'price' ? state.priceRevision : 0)
  const own = comparison?.baseline ?? currentCard(data)
  const cards = useMemo(() => {
    const cards = comparison ? [...comparison.cards] : visibleCards(data, ui)
    if (ui.gsort === 'name') return cards
    const scores = new Map(cards.map(card => {
      if (ui.gsort === 'price') return [card.id, priceFrom(card.name) ?? Infinity]
      const figures = RESOLUTIONS.flatMap(res => PRESET_SLOTS.flatMap(preset => {
        const value = fpsAt(game, card, res, preset, ui.hide)
        return value ? [value.v] : []
      }))
      const direction = ui.gsort === 'fpsd' ? -1 : 1
      return [card.id, figures.length ? direction * figures.reduce((sum, fps) => sum + fps, 0) / figures.length : Infinity]
    }))
    return cards.sort((a, b) => scores.get(a.id)! - scores.get(b.id)!)
  }, [data, game, ui, priceRevision, comparison])

  const baseline = fpsAt(game, own, '1080p', 2, ui.hide)
  const ratios = cards.flatMap(card => {
    const fps = card === own ? null : fpsAt(game, card, '1080p', 2, ui.hide)
    return fps && baseline ? [{ card, ratio: fps.v / baseline.v }] : []
  }).sort((a, b) => b.ratio - a.ratio)
  const [best, ...others] = ratios
  const banner = game.steamApp ? steamArt(game.steamApp, 'library_hero.jpg') : safeLink(game.img)
  const model = game.cf ? checkFpsGames.get(game.cf) : undefined
  const cfLinks: [string, string][] = game.cf ? cards.flatMap(card => card.cf ? [
    [card.name, `https://checkfps.io/en/fps-calculator/${encodeURIComponent(game.cf!)}/${encodeURIComponent(card.cf)}`],
  ] : []) : []

  return <section className="game">
    <div className="banner pad" style={banner ? { backgroundImage: `url("${banner}")` } : { background: game.bannerCss || 'linear-gradient(120deg,#1b1b24,#3a1520)' }}>
      <div className="wrap">
        <GameArt game={game} cover />
        <div><h2 className="disp">{game.name}</h2><p className="sub">{game.sub}</p></div>
        <div className="big">
          {best && <><b style={{ color: best.card.color }}>{best.ratio.toFixed(1)}×</b><span>{best.card.name} vs your {own.name} · 1080p High</span></>}
          {others.map(({ card, ratio }) => <span key={card.id} style={{ color: card.color }}>{card.name} {ratio.toFixed(1)}×</span>)}
        </div>
      </div>
    </div>
    <div className="gbody pad"><div className="wrap">
      {game.note && <p className="note">{game.note}</p>}
      <div className="gsort"><span className="mute">Sort cards</span><span className="seg" role="group" aria-label="Sort cards">
        {GAME_SORTS.map(([sort, label]) => <button key={sort} type="button" aria-pressed={ui.gsort === sort} onClick={() => updateUi({ gsort: sort })}>{label}</button>)}
      </span></div>
      <div className="grids">{cards.map(card => <GamePanel key={card.id} data={data} game={game} card={card} own={own} hide={ui.hide}>
        {cardDetails?.(card)}
      </GamePanel>)}</div>
      <FpsLegend />
      {!!game.notes?.length && <ul className="notes">{game.notes.map((note, index) => <li key={index}>{note}</li>)}</ul>}
      {model && <p className="src">CheckFPS figures for {model.name}, worked out for your {selectedCpu(data.pc)?.name ?? 'CPU'} and {selectedRam(data.pc)} GB RAM.
        {model.cap ? ` The game is capped at ${model.cap} FPS.` : ''} The site defaults to a Core i5-13400 and 16 GB RAM.
        {!!cfLinks.length && <> Open on CheckFPS <SourceLinks sources={cfLinks} /></>}</p>}
      {game.sourceNote ? <p className="src">{game.sourceNote}</p> : !!game.sources?.length && <p className="src">Sources <SourceLinks sources={game.sources} /></p>}
    </div></div>
  </section>
}

export function GameDetails() {
  const data = useApp(state => state.data)
  const ui = useApp(state => state.ui)
  if (!data || ui.tab !== 'games') return null
  const game = data.games.find(game => game.id === ui.game) ?? data.games[0]
  return <GameResults game={game} data={data} ui={ui} />
}
