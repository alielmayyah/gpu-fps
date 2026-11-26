import { CardBadge, CardTile, FpsValue, GameArt, Icon, fpsClass, fullCardName } from './ResultComponents'
import { availableGames, compareCardNames, currentCard, fpsAt, fpsDescription, geometricMean, percentChange, resolutionLabel, sourcePrefix, visibleCards } from './results'
import { PRESETS, PRESET_SLOTS, RESOLUTIONS, useApp, type Card, type Game, type GpuData, type Preset, type UiState } from './state'

export const TARGETS = [30, 60, 90, 120, 144]

function Settings({ ui, labeled = false }: { ui: UiState; labeled?: boolean }) {
  const update = useApp(state => state.updateUi)
  const resolution = <span className="seg" role="group" aria-label="Resolution">
      {RESOLUTIONS.map(res => <button type="button" key={res} aria-pressed={res === ui.res} onClick={() => update({ res })}>{resolutionLabel(res)}</button>)}
    </span>
  const preset = <span className="seg" role="group" aria-label="Preset">
      {PRESET_SLOTS.map(pre => <button type="button" key={pre} aria-pressed={pre === ui.pre} onClick={() => update({ pre })}>{PRESETS[pre]}</button>)}
    </span>
  return labeled ? <><div className="fld">Resolution{resolution}</div><div className="fld">Preset{preset}</div></> : <>{resolution}{preset}</>
}

export function Overview() {
  const data = useApp(state => state.data)
  const ui = useApp(state => state.ui)
  if (!data || ui.tab !== 'overview') return null
  const games = availableGames(data, ui.q)
  const cards = visibleCards(data, ui)
  return <>
    <h2 className="disp">{resolutionLabel(ui.res)} · {PRESETS[ui.pre]}</h2>
    <p className="lede">One card per game. Bars run to 200 FPS and the white tick marks 60 FPS. Select a game for its full breakdown.</p>
    <div className="row mb-1"><Settings ui={ui} /></div>
    <div className="cards">{games.length ? games.map(game => <a className="card" key={game.id} href={`#${encodeURIComponent(game.id)}`}>
      <GameArt game={game} cover />
      <div><h4>{game.name}</h4><p className="ps">{game.presets[ui.pre] || PRESETS[ui.pre]}</p>
        {cards.map(card => {
          const fps = fpsAt(game, card, ui.res, ui.pre, ui.hide)
          return <div className="br" key={card.id}>
            <span className="lab">{card.name.replace(/^(GTX|RTX|RX) /, '')}</span>
            <div className="trk"><div className={`fill${fps?.der ? ' d' : ''}`} style={{ background: card.color, width: `${Math.min(100, (fps?.v ?? 0) / 2)}%` }} />
              <span className="mk" style={{ left: '30%' }} /></div>
            <span className={`v num${fps ? '' : ' na'}`}><FpsValue fps={fps} /></span>
          </div>
        })}
      </div>
    </a>) : <div className="empty"><Icon name="search" /><p>No games match “{ui.q}”.</p></div>}</div>
  </>
}

function BestPreset({ data, game, card, ui }: { data: GpuData; game: Game; card: Card; ui: UiState }) {
  const at = (preset: Preset) => fpsAt(game, card, ui.res, preset, ui.hide)
  for (const preset of [...PRESET_SLOTS].reverse()) {
    const fps = at(preset)
    if (fps && fps.v >= ui.tgt) return <td className={fpsClass(fps)} data-tip={fpsDescription(data, game, card, ui.res, preset, fps)}>
      {game.presets[preset] || PRESETS[preset]} · {sourcePrefix(fps)}{fps.l}
    </td>
  }
  const low = at(0)
  return <td className="c-x">{low ? `Below target on Low (${sourcePrefix(low)}${low.l})` : 'No data'}</td>
}

export function Compare() {
  const data = useApp(state => state.data)
  const ui = useApp(state => state.ui)
  const update = useApp(state => state.updateUi)
  if (!data || ui.tab !== 'compare') return null
  const cards = [...data.cards].sort(compareCardNames)
  const a = cards.find(card => card.id === ui.A) ?? currentCard(data)
  const b = cards.find(card => card.id === ui.B) ?? cards.find(card => card !== a) ?? a
  const games = availableGames(data, ui.q)
  const at = (game: Game, card: Card) => fpsAt(game, card, ui.res, ui.pre, ui.hide)
  const gamePair = (game: Game) => {
    const left = at(game, a), right = at(game, b)
    return { game, left, right, ratio: left && right ? right.v / left.v : null }
  }
  const average = geometricMean(data.games.flatMap(game => gamePair(game).ratio ?? []))
  const rows = games.map(gamePair).sort((x, y) => (y.ratio ?? 0) - (x.ratio ?? 0))
  const max = Math.max(120, ...rows.flatMap(row => [row.left?.v ?? 0, row.right?.v ?? 0])) * 1.08
  const position = (fps: number) => Math.min(100, fps * 100 / max)
  const pick = (key: 'A' | 'B', selected: Card) => <label className="fld">Card {key}<select className="sel" aria-label={`Card ${key}`}
    value={selected.id} onChange={event => update({ [key]: event.target.value })}>
    {cards.map(card => <option key={card.id} value={card.id}>{fullCardName(card)}{card.vram && !/\d\s?GB/i.test(fullCardName(card)) ? ` ${card.vram}` : ''}{card.yours ? ' (yours)' : ''}</option>)}
  </select></label>

  return <>
    <h2 className="disp">Compare</h2>
    <p className="lede">Pick two cards, a resolution, a preset, and a frame-rate target.</p>
    <div className="cmp-ctrl">
      {pick('A', a)}<button className="btn ghost sm swapbtn" type="button" aria-label="Swap card A and card B" title="Swap A and B"
        onClick={() => update({ A: b.id, B: a.id })}><Icon name="swap" /></button>{pick('B', b)}
      <Settings ui={ui} labeled />
      <div className="fld">Target FPS<span className="seg" role="group" aria-label="Target FPS">{TARGETS.map(target => <button key={target}
        type="button" aria-pressed={ui.tgt === target} onClick={() => update({ tgt: target })}>{target}</button>)}</span></div>
    </div>
    <div className="headline"><b style={{ color: b.color }}>{average == null ? '–' : `${average.toFixed(2)}×`}</b>
      <p>{average == null ? 'No games have figures for both cards at this resolution and preset.' : <>
        <b style={{ color: b.color }}>{fullCardName(b)}</b> averages <b>{percentChange(average)}</b> frames compared with <b style={{ color: a.color }}>{fullCardName(a)}</b> at {resolutionLabel(ui.res)} {PRESETS[ui.pre]} across the games with figures for both cards.
      </>}</p>
    </div>
    <div className="cmphead"><CardTile card={a} label={a.yours ? 'Card A · yours' : 'Card A'} /><span className="vsx">vs</span>
      <CardTile card={b} label={b.yours ? 'Card B · yours' : 'Card B'} /></div>
    <div className="legend my-0 mb-1.5">
      {[a, b].map((card, index) => <span key={index}><i style={{ background: card.color, borderRadius: '50%' }} />{card.name}</span>)}
      <span>Dashed line marks {ui.tgt} FPS</span>
    </div>
    {rows.map(({ game, left, right, ratio }) => {
      const start = position(Math.min(left?.v ?? 0, right?.v ?? 0))
      const end = position(Math.max(left?.v ?? 0, right?.v ?? 0))
      return <div className="db" key={game.id}>
        <div className="nm"><GameArt game={game} className="th-img" /><span>{game.name}<small>{game.presets[ui.pre]}</small></span></div>
        <div className="dtrack"><span className="ax" /><span className="tg" style={{ left: `${position(ui.tgt)}%` }} />
          {left && right && <span className="seg2" style={{ left: `${start}%`, width: `${end - start}%`, background: `linear-gradient(90deg,${a.color},${b.color})` }} />}
          {left && <span className="dot" style={{ left: `${position(left.v)}%`, background: a.color }} data-tip={fpsDescription(data, game, a, ui.res, ui.pre, left)} />}
          {right && <span className="dot" style={{ left: `${position(right.v)}%`, background: b.color }} data-tip={fpsDescription(data, game, b, ui.res, ui.pre, right)} />}
        </div>
        <span className="gain" style={{ color: ratio == null ? 'var(--mute)' : ratio >= 1 ? b.color : a.color }}>{ratio == null ? 'No data' : percentChange(ratio)}</span>
      </div>
    })}
    <div className="two mt-2.5">
      <div><h3>Games at {ui.tgt}+ FPS · {resolutionLabel(ui.res)} {PRESETS[ui.pre]}</h3>
        <div className="hits">{visibleCards(data, ui).map(card => {
          const count = games.filter(game => (at(game, card)?.v ?? 0) >= ui.tgt).length
          return <div className="hit" key={card.id}><span className="hitn"><CardBadge card={{ ...card, color: undefined }} />{card.name}{card.yours && <span className="mute"> (yours)</span>}</span>
            <div className="trk"><div className="fill" style={{ width: `${games.length ? count / games.length * 100 : 0}%`, background: card.color }} /></div>
            <b>{count}/{games.length}</b>
          </div>
        })}</div>
      </div>
      <div><h3>Best setting for {ui.tgt}+ FPS at {resolutionLabel(ui.res)}</h3>
        <div className="mtw best-wrap mt-2"><table className="mt best">
          <thead><tr><th>Game</th>{[a, b].map((card, index) => <th key={index}><span className="thb"><CardBadge card={{ ...card, color: undefined }} />{card.name}</span>
            <i className="sw" style={{ background: card.color }} /></th>)}</tr></thead>
          <tbody>{games.map(game => <tr key={game.id}><td className="gn">{game.name}</td>
            <BestPreset data={data} game={game} card={a} ui={ui} /><BestPreset data={data} game={game} card={b} ui={ui} />
          </tr>)}</tbody>
        </table></div>
      </div>
    </div>
  </>
}
