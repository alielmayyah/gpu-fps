import { useState } from 'react'
import { buyCardKey, resolveBuyCards } from './buyCards'
import { CardTile, fullCardName, Icon } from './ResultComponents'
import { compareCardNames } from './results'
import { useApp } from './state'

export function BuyHeader() {
  const data = useApp(state => state.data)
  const ui = useApp(state => state.ui)
  const update = useApp(state => state.updateUi)
  const [open, setOpen] = useState(false)
  if (!data || ui.tab !== 'buy') return null
  const { buying, selling, options } = resolveBuyCards(data, ui)
  const buyKey = buying ? buyCardKey(buying) : ''
  const sellKey = buyCardKey(selling)
  const sorted = [...options].sort(([, a], [, b]) => compareCardNames(a, b))
  const cardSelect = (role: 'buying' | 'selling', selected: string) => <label className="fld">
    {role === 'buying' ? 'Card to buy' : 'Card to sell'}
    <select className="sel" aria-label={role === 'buying' ? 'Card to buy' : 'Card to sell'}
      value={selected} onChange={event => update({ [role]: event.target.value })}>
      {!selected && <option value="" disabled>Select a graphics card</option>}
      {sorted.map(([key, card]) => {
        const name = fullCardName(card)
        return <option key={key} value={key}>{name}{card.vram && !/\d\s?GB/i.test(name) ? ` · ${card.vram}` : ''}</option>
      })}
    </select>
  </label>

  return <>
    <h2 className="disp">Buy the <span aria-live="polite">{buying?.name ?? 'card you want'}</span></h2>
    <p className="lede">Every listing the page can fetch for this card from UK and Egyptian shops, cheapest first, priced in Egyptian pounds and pounds sterling.</p>
    <div className="cmphead buyhead">
      {buying && <CardTile card={buying} label="Buying" />}
      <CardTile card={selling} label="Selling" />
      <div className="btns buy-card-actions">
        <button className="btn ghost sm" type="button" disabled={!buyKey || buyKey === sellKey}
          onClick={() => update({ buying: sellKey, selling: buyKey })}>
          <Icon name="swap" />Swap buying and selling
        </button>
        <button className="btn ghost sm" type="button" aria-expanded={open} aria-controls="buy-card-selectors" onClick={() => setOpen(!open)}>
          <Icon name="gpu" />{open ? 'Done' : 'Change cards'}
        </button>
      </div>
    </div>
    <div id="buy-card-selectors" hidden={!open}>
      <div className="buy-card-selectors">
        {cardSelect('buying', buyKey)}
        {cardSelect('selling', sellKey)}
        {(ui.buying || ui.selling) && <button className="btn ghost sm" type="button" onClick={() => update({ buying: null, selling: null })}>
          Use Upgrade cards
        </button>}
      </div>
    </div>
  </>
}
