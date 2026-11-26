import { useState, type CSSProperties } from 'react'
import { iconPaths, maker, makerMarks } from './icons'
import { checkFpsCards } from './checkfps'
import { fpsZone, safeLink, sourcePrefix, steamArt, type Fps } from './results'
import type { Card, Game } from './state'

export function FpsValue({ fps }: { fps: Fps | null }) {
  if (!fps) return <>—</>
  return <>{sourcePrefix(fps) && <span className="t">~</span>}{fps.l}</>
}

export function fpsClass(fps: Fps | null) {
  return fps ? `${fpsZone(fps.v)}${fps.der ? ' c-d' : ''}${fps.k === 'u' ? ' c-u' : ''}` : 'c-x'
}

export function GameArt({ game, cover = false, className = '' }: { game: Game; cover?: boolean; className?: string }) {
  const [failed, setFailed] = useState<string | null>(null)
  const [failedFallback, setFailedFallback] = useState<string | null>(null)
  const useSteam = Boolean(game.steamApp && game.poster !== false)
  const image = useSteam ? steamArt(game.steamApp!, 'library_600x900.jpg') : !game.posterCss ? safeLink(game.img) : undefined
  const fallback = game.steamApp ? steamArt(game.steamApp, 'header.jpg') : undefined
  const src = image && failed === image ? (failedFallback !== fallback ? fallback : undefined) : image
  const artwork = src && <img className={cover ? undefined : className} loading="lazy" src={src}
    alt={cover ? `${game.name} cover art` : ''} onError={() => {
      if (image && src === image) setFailed(image)
      else setFailedFallback(src)
    }} />

  if (!cover) return artwork || <span className={`${className} tp`} style={{ display: 'inline-block', background: game.posterCss || '#3a3a48' }} />
  return <div className={`poster ${image ? '' : 'drawn'} ${className}`}
    style={image ? undefined : { background: game.posterCss || 'linear-gradient(150deg,#3a3a48,#15151b)' }}>
    <span className="ph">{image ? game.name : game.name.toUpperCase()}</span>{artwork}
  </div>
}

export const fullCardName = (card: Card) => card.full || (card.cf && checkFpsCards.get(card.cf)?.full) || card.name

type CardPhoto = { img: string; from?: string }
function getPhoto(card: Card) {
  const photos = (window as Window & { CARD_IMAGES?: Record<string, CardPhoto> }).CARD_IMAGES
  const photo = (card.cf && photos?.[card.cf]) || photos?.[card.id]
  return photo && /^https:\/\//i.test(photo.img) ? photo : null
}

export function CardBadge({ card, photo, large = false }: { card: Card; photo?: CardPhoto | null; large?: boolean }) {
  const brand = maker(fullCardName(card))
  const mark = brand ? makerMarks[brand] : undefined
  const [failed, setFailed] = useState<string>()
  const image = photo && photo.img !== failed ? photo.img : undefined
  return <span className={`mkw${large ? ' lg' : ''}${image ? ' has' : ''}`} style={{ '--c': card.color } as CSSProperties}>
    {image && <img className="cph" src={image} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(image)} />}
    {mark ? <svg className="bm" viewBox="0 0 24 24" role="img" aria-label={mark[0]}>
      <rect width="24" height="24" rx="6" fill={mark[1]} />
      <g dangerouslySetInnerHTML={{ __html: mark[2] }} />
    </svg> : <span className="bm bm-x"><Icon name="gpu" /></span>}
    {card.color && <i />}
  </span>
}

export function CardTile({ card, label }: { card: Card; label: string }) {
  const photo = getPhoto(card)
  const name = fullCardName(card)
  return <div className="ctile" style={{ '--c': card.color } as CSSProperties}>
    <CardBadge card={card} photo={photo} large />
    <span className="ctx"><small>{label}</small><b>{name}</b>
      {card.vram && !/\d\s?GB/i.test(name) && <em>{card.vram}</em>}
      {photo?.from && <em className="credit">Photo: {photo.from}</em>}
    </span>
  </div>
}

export function CardPhotoBadge({ card }: { card: Card }) {
  return <CardBadge card={card} photo={getPhoto(card)} />
}

export function Icon({ name }: { name: keyof typeof iconPaths }) {
  return <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
    strokeLinejoin="round" aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: iconPaths[name] }} />
}

export function FpsLegend({ table = false }: { table?: boolean }) {
  return <div className="legend">
    <span><i className="z0" />under 30 FPS</span>
    <span><i className="z1" />30–59</span>
    <span><i className="z2" />60–119</span>
    <span><i className="z3" />120+</span>
    <span><i className="c-d bg-[#333]" />{table ? 'derived (worked out, not found)' : 'derived'}</span>
    {table ? <><span><i className="c-u bg-[#333]" />your measurement</span><span>~ estimate</span></> : <span>hover a cell for its source</span>}
  </div>
}
