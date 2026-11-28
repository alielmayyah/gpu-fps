import { useMemo, useState } from 'react'
import { calculateFps, checkFps, checkFpsCards, checkFpsPresets } from './checkfps'
import { fpsZone, safeLink, steamArt } from './results'
import { RESOLUTIONS, useApp, type Resolution } from './state'

const gpu = checkFpsCards.get('rtx-4070-super')
const cpu = checkFps?.cpus.find(({ slug }) => slug === 'ryzen-7-5800x')
const memory = 32
const presets = ['Low', 'Medium', 'High', 'Ultra'] as const
const sortOptions = ['Catalog order', 'Title A–Z', ...RESOLUTIONS] as const
type Sort = typeof sortOptions[number]

function normalizeTitle(value: string) {
  return value.toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]/g, '')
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

export function MyGpu() {
  const active = useApp(state => state.ui.tab === 'my-gpu')
  const [query, setQuery] = useState('')
  const [preset, setPreset] = useState(2)
  const [sort, setSort] = useState<Sort>('Catalog order')
  const rows = useMemo(() => {
    if (!active || !checkFps || !gpu || !cpu) return []
    const scores = gpu.s
    const processor = cpu
    return checkFps.games.map(game => ({
      ...game,
      searchable: normalizeTitle(game.name),
      fps: RESOLUTIONS.map((_, index) => calculateFps(game, scores, processor, index, checkFpsPresets[preset], memory)),
    }))
  }, [active, preset])

  if (!active) return null
  if (!gpu || !cpu || !checkFps || !rows.length) {
    return <><h2 className="disp" id="my-gpu-heading">MY GPU</h2><p className="lede">The game catalog is unavailable.</p></>
  }

  const search = normalizeTitle(query)
  const shown = rows.filter(game => game.searchable.includes(search))
  const resolutionIndex = RESOLUTIONS.indexOf(sort as Resolution)
  if (sort === 'Title A–Z') shown.sort((a, b) => a.name.localeCompare(b.name))
  if (resolutionIndex >= 0) shown.sort((a, b) => b.fps[resolutionIndex] - a.fps[resolutionIndex] || a.name.localeCompare(b.name))

  const at4K60 = shown.filter(game => game.fps[2] >= 60).length
  const at4K144 = shown.filter(game => game.fps[2] >= 144).length

  return <>
    <div className="my-gpu-intro">
      <div>
        <h2 className="disp" id="my-gpu-heading">MY GPU</h2>
        <p className="my-gpu-name">GeForce RTX 4070 SUPER <span>12 GB VRAM</span></p>
        <p className="mute">Ryzen 7 5800X · 32 GB DDR4-3200 · 4K 144 Hz display</p>
      </div>
      <dl className="my-gpu-metrics">
        <div><dt>Games shown</dt><dd>{shown.length}</dd></div>
        <div><dt>60+ FPS at 4K</dt><dd>{at4K60}</dd></div>
        <div><dt>144+ FPS at 4K</dt><dd>{at4K144}</dd></div>
      </dl>
    </div>
    <div className="my-gpu-controls">
      <label className="fld">Search {rows.length} games
        <input className="inp" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search by title" />
      </label>
      <div className="fld">
        <span id="my-gpu-preset">Graphics preset</span>
        <div className="seg" role="group" aria-labelledby="my-gpu-preset">
          {presets.map((name, index) => <button key={name} type="button" aria-pressed={preset === index} onClick={() => setPreset(index)}>{name}</button>)}
        </div>
      </div>
      <label className="fld">Sort by
        <select className="sel" value={sort} onChange={event => setSort(event.target.value as Sort)}>
          {sortOptions.map(option => <option key={option} value={option}>{RESOLUTIONS.some(res => res === option) ? `${option} FPS, highest first` : option}</option>)}
        </select>
      </label>
    </div>
    <p className="my-gpu-method mute" id="my-gpu-method">
      Estimated FPS at native resolution with ray tracing, upscaling, and frame generation off. Game links open the corresponding CheckFPS estimate.
    </p>
    <span className="sr-only" role="status">{shown.length} games match your search.</span>
    {shown.length ? <div className="my-gpu-results">
      <table aria-label={`${presets[preset]} preset FPS estimates`} aria-describedby="my-gpu-method">
        <thead><tr>
          <th scope="col">Game</th>
          {RESOLUTIONS.map(res => <th scope="col" key={res}>{res}</th>)}
        </tr></thead>
        <tbody>{shown.map(game => <tr key={game.slug}>
          <th scope="row"><a href={`https://checkfps.io/en/fps-calculator/${encodeURIComponent(game.slug)}/${gpu.slug}`} target="_blank" rel="noopener noreferrer">
            <GameThumbnail app={game.app} image={game.img} /><span>{game.name}</span>
          </a></th>
          {game.fps.map((fps, index) => <td key={RESOLUTIONS[index]}>
            <span className={`my-gpu-fps ${fpsZone(fps)}`}>{fps}{fps >= 500 ? '+' : ''}</span>
          </td>)}
        </tr>)}</tbody>
      </table>
    </div> : <p className="box">No games match “{query.trim()}”.</p>}
  </>
}
