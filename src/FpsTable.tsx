import { appActions } from './main.js'
import { Fragment, useEffect, useState } from 'react'
import { FpsLegend, FpsValue, GameArt, fpsClass } from './ResultComponents'
import { availableGames, fpsAt, fpsDescription, resolutionLabel, visibleCards } from './results'
import { PRESETS, PRESET_SLOTS, RESOLUTIONS, useApp, type Game } from './state'

const RESOLUTION_FILTERS = ['all', ...RESOLUTIONS] as const
const PRESET_FILTERS = ['all', ...PRESET_SLOTS] as const

export function FpsTable() {
  const data = useApp(state => state.data)
  const ui = useApp(state => state.ui)
  const updateUi = useApp(state => state.updateUi)
  const [editing, setEditing] = useState(false)
  useEffect(() => {
    document.body.classList.toggle('editing', editing && ui.tab === 'table')
    return () => document.body.classList.remove('editing')
  }, [editing, ui.tab])

  if (!data || ui.tab !== 'table') return null
  const { hide, sort, q, tres, tpre } = ui
  const cards = visibleCards(data, ui)
  const games = [...availableGames(data, q)]
  const resolutions = tres === 'all' ? RESOLUTIONS : [tres]
  const presets = tpre === 'all' ? PRESET_SLOTS : [tpre]
  const showResolution = resolutions.length > 1
  const showPreset = presets.length > 1
  const leadingColumns = 1 + Number(showResolution) + Number(showPreset)
  const columns = leadingColumns + cards.length
  const rows = resolutions.flatMap(res => presets.map((preset, index) => ({ res, preset, firstPreset: index === 0 })))
  const hits = cards.map(() => 0)

  const sortCard = sort && data.cards.find(card => card.id === sort.col)
  if (sort) {
    const score = (game: Game) => {
      if (!sortCard) return sort.col === 'name' ? game.name.toLowerCase() : -1
      const figures = rows.flatMap(({ res, preset }) => {
        const value = fpsAt(game, sortCard, res, preset, hide)
        return value ? [value.v] : []
      })
      return figures.length ? figures.reduce((sum, fps) => sum + fps, 0) / figures.length : -1
    }
    const scores = new Map(games.map(game => [game.id, score(game)]))
    games.sort((a, b) => {
      const left = scores.get(a.id)!, right = scores.get(b.id)!
      return (left < right ? -1 : left > right ? 1 : 0) * sort.dir
    })
  }

  const selectSort = (col: string) => updateUi({
    sort: sort?.col === col ? (sort.dir === -1 ? { col, dir: 1 } : null) : { col, dir: col === 'name' ? 1 : -1 },
  })
  const sortArrow = (col: string) => sort?.col === col && <span className="arr" aria-hidden="true">{sort.dir > 0 ? '▲' : '▼'}</span>
  const sortOrder = (col: string) => sort?.col === col ? (sort.dir === 1 ? 'ascending' : 'descending') : undefined
  const resLabel = tres === 'all' ? 'all resolutions' : resolutionLabel(tres)
  const presetLabel = tpre === 'all' ? 'all presets' : PRESETS[tpre]

  return <>
    <h2 className="disp">Everything · {resLabel} · {presetLabel}</h2>
    <p className="lede">Every game and every card in FPS. Select a column heading to sort. Hover a cell for its source, or turn on <b>Edit numbers</b> to edit a cell.</p>
    <div className="row">
      <span className="seg" role="group" aria-label="Table resolution">
        {RESOLUTION_FILTERS.map(res => <button type="button" key={res} aria-pressed={tres === res}
          onClick={() => updateUi({ tres: res })}>{res === 'all' ? 'All resolutions' : resolutionLabel(res)}</button>)}
      </span>
      <span className="seg" role="group" aria-label="Table preset">
        {PRESET_FILTERS.map(preset => <button type="button" key={preset} aria-pressed={tpre === preset}
          onClick={() => updateUi({ tpre: preset })}>{preset === 'all' ? 'All presets' : PRESETS[preset]}</button>)}
      </span>
      <label className="chk"><input type="checkbox" checked={editing} onChange={event => setEditing(event.target.checked)} /> Edit numbers</label>
    </div>
    <div className="mtw"><table className="mt">
      <thead><tr>
        <th className="sort" aria-sort={sortOrder('name')} onClick={() => selectSort('name')}>
          <button type="button">Game{sortArrow('name')}</button>
        </th>
        {showResolution && <th>Resolution</th>}
        {showPreset && <th>Setting</th>}
        {cards.map(card => <th className="sort" aria-sort={sortOrder(card.id)} key={card.id}
          data-tip={`Sort by ${card.name}`} onClick={() => selectSort(card.id)}>
          <button type="button">{card.name}{sortArrow(card.id)}</button><br />
          <span className="font-medium text-mute">{card.yours ? 'yours' : card.vram}</span>
          <i className="sw" style={{ background: card.color }} />
        </th>)}
      </tr></thead>
      <tbody>
        {!games.length && <tr><td colSpan={columns} className="rs text-left p-4">No games match “{q}”.</td></tr>}
        {games.map(game => <Fragment key={game.id}>
          <tr className="sep"><td colSpan={columns} /></tr>
          {rows.map(({ res, preset, firstPreset }, index) => <tr key={`${res}-${preset}`}>
            {index === 0 && <td className="gn" rowSpan={rows.length}>
              <a href={`#${encodeURIComponent(game.id)}`}><GameArt game={game} className="th-img" />
                <span><span>{game.name}</span><small>{showPreset ? (game.sub || '').split(' · ')[0] : game.presets[preset] || PRESETS[preset]}</small></span>
              </a>
            </td>}
            {showResolution && <td className={`rs${firstPreset ? ' r1' : ''}`}>{firstPreset && resolutionLabel(res)}</td>}
            {showPreset && <td className="rs">{game.presets[preset] || PRESETS[preset]}</td>}
            {cards.map((card, col) => {
              const fps = fpsAt(game, card, res, preset, hide)
              if (fps && fps.v >= 60) hits[col]++
              const edit = () => { appActions?.openDlg(game.id, card.id, res, preset) }
              return <td key={card.id} className={`v ${fpsClass(fps)}`}
                data-tip={fpsDescription(data, game, card, res, preset, fps)} onClick={editing ? edit : undefined}>
                {editing ? <button type="button" aria-label={`Edit ${game.name}, ${card.name}, ${res}, ${PRESETS[preset]}`}><FpsValue fps={fps} /></button>
                  : <FpsValue fps={fps} />}
              </td>
            })}
          </tr>)}
        </Fragment>)}
      </tbody>
      <tfoot><tr><td colSpan={leadingColumns} className="text-left">Rows at 60+ FPS</td>
        {cards.map((card, col) => <td key={card.id}>{hits[col]} of {games.length * rows.length}</td>)}
      </tr></tfoot>
    </table></div>
    <FpsLegend table />
  </>
}
