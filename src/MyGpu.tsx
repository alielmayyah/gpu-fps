import { useMemo, useRef, useState } from 'react'
import { calculateFps, checkFps, checkFpsCards, checkFpsPresets } from './checkfps'
import { fpsZone, safeLink, steamArt } from './results'
import { RESOLUTIONS, useApp, type Resolution } from './state'
import { catalogSeries, extraSeriesGames, gameSeries, seriesAliases, type GameSeries } from './myGpuSeries'

const gpuSlug = 'rtx-4070-super'
const gpu = checkFpsCards.get(gpuSlug)
const previousGpu = checkFpsCards.get('gtx-1050-ti')
const cpu = checkFps?.cpus.find(({ slug }) => slug === 'ryzen-7-5800x')
const memory = 32
const presets = ['Low', 'Medium', 'High', 'Ultra'] as const
const sortOptions = ['Catalog order', 'Title A–Z', ...RESOLUTIONS] as const
const views = ['Cards', 'List'] as const
const pageSize = 36
type Sort = typeof sortOptions[number]
type View = typeof views[number]

type GameRow = {
  slug: string
  name: string
  app: number | null
  img: string | null
  series?: GameSeries
  href: string | null
  note?: string
  searchable: string
  fps: number[][] | null
  previousFps: number[][] | null
}

function searchText(value: string) {
  return value.normalize('NFKD').toLowerCase().replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, ' ').trim()
}

function gameSearch(name: string, slug: string, series?: GameSeries, aliases = '') {
  const values = [name, slug, series ?? '', series ? seriesAliases[series] ?? '' : '', aliases].map(searchText).filter(Boolean)
  return [...values, ...values.map(value => value.replaceAll(' ', ''))].join(' ')
}

function matchesSearch(game: GameRow, terms: string[]) {
  return terms.every(term => game.searchable.split(' ').some(word => word.startsWith(term)))
}

function GameThumbnail({ app, image }: { app: number | null; image: string | null }) {
  const steam = app ? steamArt(app, 'capsule_184x69.jpg') : undefined
  const catalog = safeLink(image)
  const [failed, setFailed] = useState(0)
  const sources = [steam, catalog].filter(Boolean)
  const src = sources[failed]
  return <span className="my-gpu-thumb" aria-hidden="true">{src && <img
    src={src} alt="" loading="lazy" width={64} height={28}
    onError={() => setFailed(index => index + 1)}
  />}</span>
}

function GameLink({ game }: { game: GameRow }) {
  const title = <><GameThumbnail app={game.app} image={game.img} /><span>{game.name}</span></>
  if (!game.href) return <span className="my-gpu-game-name">{title}</span>
  return <a className="my-gpu-game-name" href={game.href} target="_blank" rel="noopener noreferrer">{title}</a>
}

function GameCard({ game, preset }: { game: GameRow; preset: number }) {
  return <article className="my-gpu-card">
    <h3 className="my-gpu-title"><GameLink game={game} /></h3>
    {game.note && <p className="my-gpu-card-note">{game.note}</p>}
    {game.fps ? <table aria-label={`${game.name} FPS estimates`} aria-describedby="my-gpu-method">
      <thead><tr>
        <th scope="col"><span className="sr-only">Resolution</span></th>
        {presets.map(name => <th key={name} scope="col">{name}</th>)}
      </tr></thead>
      <tbody>{game.fps.map((values, index) => {
        const resolution = RESOLUTIONS[index]
        return <tr key={resolution}>
          <th scope="row">{resolution}</th>
          {values.map((fps, slot) => {
            const oldFps = game.previousFps?.[index][slot]
            return <td key={presets[slot]}>
              <div className={`my-gpu-tile ${fpsZone(fps)}${slot === preset ? ' selected' : ''}`}>
                <strong><span aria-hidden="true">~</span>{fps}{fps >= 500 ? '+' : ''}</strong>
                {oldFps != null && <small>{(fps / oldFps).toFixed(1)}×</small>}
              </div>
            </td>
          })}
        </tr>
      })}</tbody>
    </table> : <p className="my-gpu-no-estimate">FPS estimates unavailable for this title.</p>}
  </article>
}

export function MyGpu() {
  const active = useApp(state => state.ui.tab === 'my-gpu')
  const [query, setQuery] = useState('')
  const searchInput = useRef<HTMLInputElement>(null)
  const [preset, setPreset] = useState(2)
  const [sort, setSort] = useState<Sort>('Catalog order')
  const [series, setSeries] = useState<GameSeries>('All games')
  const [view, setView] = useState<View>('Cards')
  const [limit, setLimit] = useState(pageSize)
  const rows = useMemo<GameRow[]>(() => {
    if (!active || !checkFps || !gpu || !cpu) return []
    const scores = gpu.s
    const processor = cpu
    const previousScores = previousGpu?.s
    const catalog = checkFps.games.map(game => {
      const details = catalogSeries.get(game.slug)
      const name = details?.title ?? game.name
      return {
        ...game,
        name,
        note: details?.note,
        series: details?.series,
        href: `https://checkfps.io/en/fps-calculator/${encodeURIComponent(game.slug)}/${gpuSlug}`,
        searchable: gameSearch(name, game.slug, details?.series, details?.aliases),
        fps: RESOLUTIONS.map((_, index) => checkFpsPresets.map(quality => calculateFps(game, scores, processor, index, quality, memory))),
        previousFps: previousScores
          ? RESOLUTIONS.map((_, index) => checkFpsPresets.map(quality => calculateFps(game, previousScores, processor, index, quality, memory)))
          : null,
      }
    })
    const catalogSlugs = new Set(catalog.map(game => game.slug))
    const extras = extraSeriesGames.flatMap(([series, games]) => games.map(([slug, name, source, aliases]) => {
      const app = typeof source === 'number' ? source : null
      return {
        slug, name, app, series,
        img: null,
        href: app ? `https://store.steampowered.com/app/${app}/` : typeof source === 'string' ? source : null,
        searchable: gameSearch(name, slug, series, aliases),
        fps: null,
        previousFps: null,
      }
    }))
    return [...catalog, ...extras.filter(game => !catalogSlugs.has(game.slug))]
  }, [active])

  if (!active) return null
  if (!gpu || !cpu || !checkFps || !rows.length) {
    return <><h2 className="disp" id="my-gpu-heading">MY GPU</h2><p className="lede">The game catalog is unavailable.</p></>
  }

  const terms = searchText(query).split(' ').filter(Boolean)
  const shown = rows.filter(game => (series === 'All games' || game.series === series) && matchesSearch(game, terms))
  const resolutionIndex = RESOLUTIONS.indexOf(sort as Resolution)
  if (sort === 'Title A–Z') shown.sort((a, b) => a.name.localeCompare(b.name))
  if (resolutionIndex >= 0) shown.sort((a, b) => (b.fps?.[resolutionIndex][preset] ?? 0) - (a.fps?.[resolutionIndex][preset] ?? 0) || a.name.localeCompare(b.name))

  const at4K60 = shown.filter(game => (game.fps?.[2][preset] ?? 0) >= 60).length
  const at4K144 = shown.filter(game => (game.fps?.[2][preset] ?? 0) >= 144).length

  return <>
    <div className="my-gpu-intro">
      <div>
        <h2 className="disp" id="my-gpu-heading">MY GPU</h2>
        <p className="my-gpu-name">GeForce RTX 4070 SUPER <span>12 GB VRAM</span></p>
        <p className="mute">Ryzen 7 5800X · 32 GB DDR4-3200 · 4K 144 Hz display</p>
      </div>
      <dl className="my-gpu-metrics">
        <div><dt>Games matched</dt><dd>{shown.length}</dd></div>
        <div><dt>60+ FPS at 4K</dt><dd>{at4K60}</dd></div>
        <div><dt>144+ FPS at 4K</dt><dd>{at4K144}</dd></div>
      </dl>
    </div>
    <div className="my-gpu-discovery">
      <div className="fld">
        <label htmlFor="my-gpu-search">Search {rows.length} games</label>
        <div className="my-gpu-search-row" role="search">
          <input ref={searchInput} className="inp" id="my-gpu-search" type="search" value={query} onChange={event => { setQuery(event.target.value); setLimit(pageSize) }} placeholder="Title, series, or abbreviation" />
          <button className="btn ghost sm" type="button" disabled={!query} onClick={() => { setQuery(''); setLimit(pageSize); searchInput.current?.focus() }}>Clear</button>
        </div>
      </div>
      <div className="fld">
        <span id="my-gpu-series">Series</span>
        <div className="seg" role="group" aria-labelledby="my-gpu-series">
          {gameSeries.map(option => <button key={option} type="button" aria-pressed={series === option} onClick={() => { setSeries(option); setLimit(pageSize) }}>{option}</button>)}
        </div>
      </div>
    </div>
    <div className="my-gpu-controls">
      <div className="fld">
        <span id="my-gpu-preset">{view === 'Cards' ? 'Preset for ranking and totals' : 'Graphics preset'}</span>
        <div className="seg" role="group" aria-labelledby="my-gpu-preset">
          {presets.map((name, index) => <button key={name} type="button" aria-pressed={preset === index} onClick={() => setPreset(index)}>{name}</button>)}
        </div>
      </div>
      <label className="fld">Sort by
        <select className="sel" value={sort} onChange={event => setSort(event.target.value as Sort)}>
          {sortOptions.map(option => <option key={option} value={option}>{RESOLUTIONS.some(res => res === option) ? `${option} FPS, highest first` : option}</option>)}
        </select>
      </label>
      <div className="fld my-gpu-view">
        <span id="my-gpu-view-label">View</span>
        <div className="seg" role="group" aria-labelledby="my-gpu-view-label">
          {views.map(option => <button key={option} type="button" aria-pressed={view === option} onClick={() => setView(option)}>{option}</button>)}
        </div>
      </div>
    </div>
    <p className="my-gpu-method mute" id="my-gpu-method">
      CheckFPS estimates at native resolution with upscaling and frame generation off.
      {view === 'Cards' && previousGpu && ' The × value compares estimated FPS with your GTX 1050 Ti at the same settings.'}
    </p>
    <span className="sr-only" role="status">{shown.length} games match your search.</span>
    {!shown.length ? <p className="box">No games match your search and series filter.</p> : view === 'Cards' ? <>
      <div className="my-gpu-cards">
        {shown.slice(0, limit).map(game => <GameCard key={game.slug} game={game} preset={preset} />)}
      </div>
      <div className="my-gpu-pagination">
        <span className="mute">Showing {Math.min(limit, shown.length)} of {shown.length} games</span>
        {shown.length > limit && <button className="btn ghost sm" type="button" onClick={() => setLimit(limit + pageSize)}>Show more games</button>}
      </div>
    </> : <div className="my-gpu-results">
      <table aria-label={`${presets[preset]} preset FPS estimates`} aria-describedby="my-gpu-method">
        <thead><tr>
          <th scope="col">Game</th>
          {RESOLUTIONS.map(res => <th scope="col" key={res}>{res}</th>)}
        </tr></thead>
        <tbody>{shown.map(game => <tr key={game.slug}>
          <th scope="row"><GameLink game={game} />{game.note && <small className="my-gpu-card-note">{game.note}</small>}</th>
          {RESOLUTIONS.map((resolution, index) => {
            const fps = game.fps?.[index][preset]
            return <td key={resolution}>{fps == null ? <span title="FPS estimate unavailable">—</span>
              : <span className={`my-gpu-fps ${fpsZone(fps)}`}>{fps}{fps >= 500 ? '+' : ''}</span>}</td>
          })}
        </tr>)}</tbody>
      </table>
    </div>}
  </>
}
