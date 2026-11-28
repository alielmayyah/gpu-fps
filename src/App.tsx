import { useLayoutEffect } from 'react'
import { initializeApp } from './main.js'
import { GameDetails, GamePicker } from './Games'
import { MyGpu } from './MyGpu'
import { FpsTable } from './FpsTable'
import { Upgrade } from './Upgrade'
import { Compare, Overview } from './Performance'
import { BuyHeader } from './BuyHeader'
import { FiveCardComparison } from './FiveCardComparison'

export function App() {
  useLayoutEffect(initializeApp, [])

  return (
    <>
      <header className="hero pad">
        <div className="wrap top">
          <div className="hero-txt">
            <h1 className="disp" id="h1"></h1>
            <p id="heroP"></p>
            <div className="btns hero-btns"><button className="btn ghost sm" type="button" data-go="add" data-ic="add">Add a game or card</button><button className="btn ghost sm" type="button" data-go="pc" data-ic="cpu">Change CPU or RAM</button></div>
            <p className="edited" id="edited">You're viewing your edited data, saved in this browser. <button type="button" data-go="edit">Manage edits</button></p>
          </div>
          <div className="stats" id="stats"></div>
        </div>
      </header>

      <div className="bar pad"><div className="wrap">
        <nav className="tabs" role="tablist" aria-label="Sections" id="tabs">
          <button type="button" role="tab" data-t="my-gpu" data-ic="gpu" aria-controls="my-gpu-panel" id="my-gpu-tab">MY GPU</button>
          <button type="button" role="tab" data-t="upgrade" data-ic="upgrade">Upgrade</button>
          <button type="button" role="tab" data-t="buy" data-ic="buy">Buy</button>
          <button type="button" role="tab" data-t="compare" data-ic="compare">Compare</button>
          <button type="button" role="tab" data-t="five-card-comparison" data-ic="gpu" aria-label="5-card comparison">5 GPUs</button>
          <button type="button" role="tab" data-t="games" data-ic="games">Games</button>
          <button type="button" role="tab" data-t="table" data-ic="table">Table</button>
          <div className="more" id="more">
            <button type="button" className="more-btn" id="moreBtn" aria-haspopup="true" aria-expanded="false" aria-controls="moreMenu" data-ic="more"><span id="moreLab">More</span></button>
            <div className="more-menu" id="moreMenu">
              <button type="button" role="tab" data-t="overview" data-ic="overview">Overview</button>
              <button type="button" role="tab" data-t="add" data-ic="add">Add games &amp; cards</button>
              <button type="button" role="tab" data-t="pc" data-ic="pc">Your PC</button>
              <button type="button" role="tab" data-t="edit" data-ic="edit">Edit data</button>
              <button type="button" role="tab" data-t="notes" data-ic="notes">Notes &amp; sources</button>
            </div>
          </div>
        </nav>
        <button type="button" className="ftoggle" id="ftoggle" aria-expanded="false" aria-controls="cardrow"><span data-ic="filter" className="ftl">Filters</span><span className="fsum" id="fsum"></span><span className="chev" aria-hidden="true">▾</span></button>
        <div className="row cardrow" id="cardrow">
          <label className="sbox" data-ic="search"><input className="search" id="q" type="search" placeholder="Filter games…" aria-label="Filter games" /></label>
          <label className="chk" title="Hide numbers that were worked out (interpolated, scaled or assumed) and keep only measured figures and site estimates"><input type="checkbox" id="hide" /> Sourced numbers only</label>
          <button type="button" className="ctoggle" id="ctoggle" aria-expanded="false" aria-controls="cardToggles" data-ic="gpu"><span id="csum">Cards</span><span className="chev" aria-hidden="true">▾</span></button>
          <span className="ctog" id="cardToggles"></span>
        </div>
      </div></div>

      {/* TABLE */}
      <section className="sec pad tabp" data-tab="table"><div className="wrap">
        <FpsTable />
      </div></section>

      {/* OVERVIEW */}
      <section className="sec pad tabp" data-tab="overview"><div className="wrap">
        <Overview />
      </div></section>

      {/* COMPARE */}
      <section className="sec pad tabp" data-tab="compare"><div className="wrap">
        <Compare />
      </div></section>

      <div className="tabp" data-tab="five-card-comparison"><FiveCardComparison /></div>

      {/* GAMES */}
      <section className="sec pad tabp" data-tab="my-gpu" id="my-gpu-panel" role="tabpanel" aria-labelledby="my-gpu-tab"><div className="wrap">
        <MyGpu />
      </div></section>

      <section className="sec pad tabp pb-0" data-tab="games"><div className="wrap">
        <h2 className="disp">Game by game</h2>
        <p className="lede">Pick a game to see every card at every resolution and preset, with notes and sources.</p>
        <GamePicker />
      </div></section>
      <main className="tabp" data-tab="games" id="gameView"><GameDetails /></main>

      {/* UPGRADE (home): pick two cards, see the difference */}
      <section className="sec pad tabp" data-tab="upgrade"><div className="wrap">
        <Upgrade />
      </div></section>

      {/* BUY: every live listing for the card picked on Upgrade, what your old card sells for, GBP ⇄ EGP */}
      <section className="sec pad tabp" data-tab="buy"><div className="wrap">
        <BuyHeader />
        <div className="buygrid">
          <div className="buymain">
            <div className="prfbar">
              <span className="seg" id="prCond" role="group" aria-label="Condition"></span>
              <span className="seg" id="prSort" role="group" aria-label="Sort"></span>
              <label className="chk"><input type="checkbox" id="prStock" /> In stock only</label>
              <details className="refine">
                <summary data-ic="filter">Refine</summary>
                <div className="refbox">
                  <label className="fld">Add a brand or model to the search<input className="inp" id="prQ" maxLength={60} placeholder="e.g. Sapphire Pulse, Ventus, OC" autoComplete="off" /></label>
                  <label className="chk" title="Keep listings this page would normally hide: laptops, whole PCs, boxes, faulty cards"><input type="checkbox" id="prAll" /> Include laptops and parts</label>
                </div>
              </details>
              <button className="btn ghost sm" type="button" id="prGo" data-ic="refresh">Refresh</button>
            </div>
            <div id="prLive" aria-live="polite"></div>
            <details className="box othersites">
              <summary><span data-ic="pin">Search on other sites</span><small>Dubizzle, Facebook Marketplace, eBay sold listings and more, which can’t be listed here</small></summary>
              <p className="msg warnmsg" id="prMsg" role="status"></p>
              <div className="prgrid" id="prLinks"></div>
            </details>
          </div>
          <aside className="buyside">
            <div className="box upsell">
              <div className="addhead"><h4 data-ic="cash">What the <span id="sellName"></span> sells for</h4><button className="btn ghost sm" type="button" id="prSellGo" data-ic="refresh">Refresh</button></div>
              <div id="prSellLive"></div>
              <div className="prl" id="sellLinks"></div>
            </div>
            <div className="box fxbox">
              <div className="addhead"><h4 data-ic="coins">GBP ⇄ EGP</h4><button className="btn ghost sm" type="button" id="fxLiveBtn" hidden>Use live rate</button></div>
              <div className="fxrow">
                <label className="fld">Pounds (GBP)<input className="inp" id="fxGbp" type="number" inputMode="decimal" min="0" step="any" /></label>
                <span className="fxeq" aria-hidden="true">⇄</span>
                <label className="fld">Egyptian pounds (EGP)<input className="inp" id="fxEgp" type="number" inputMode="decimal" min="0" step="any" /></label>
              </div>
              <div className="fxrow fxrow2">
                <label className="fld">1 GBP = EGP<input className="inp" id="fxRate" type="number" inputMode="decimal" min="0" step="any" /></label>
                <label className="fld">+ shipping / customs %<input className="inp" id="fxShip" type="number" inputMode="decimal" min="0" step="any" placeholder="0" /></label>
              </div>
              <p className="fxlanded" id="fxLanded"></p>
              <p className="mute m-0 text-[13px]" id="fxNote"></p>
            </div>
          </aside>
        </div>
      </div></section>

      {/* PC */}
      <section className="sec pad tabp" data-tab="pc"><div className="wrap">
        <h2 className="disp">Your PC</h2>
        <p className="lede">What these numbers mean on your machine: a strong CPU, plenty of RAM, and a 4K 144 Hz monitor that the GTX 1050 Ti can't drive.</p>
        <div className="pc">
          <div className="pcl">
        <div className="box cpubox">
          <h4 data-ic="cpu">Work out the numbers for</h4>
          <div className="cpurow">
            <label className="fld">Processor<select className="sel" id="cpuSel"></select></label>
            <label className="fld">RAM<select className="sel" id="ramSel"><option value="8">8 GB</option><option value="16">16 GB</option><option value="32">32 GB or more</option></select></label>
          </div>
          <p className="mute m-0 text-[13px]">Every CheckFPS number on the page is recalculated for this processor and RAM, the same way checkfps.io does it.</p>
          <p className="msg" id="cpuMsg"></p>
        </div>
            <dl className="specs" id="specs"></dl>
          </div>
          <div className="verd" id="verd"></div>
        </div>
      </div></section>

      {/* ADD */}
      <section className="sec pad tabp" data-tab="add"><div className="wrap">
        <h2 className="disp">Add games &amp; cards</h2>
        <p className="lede">Search everything on <a href="https://checkfps.io" target="_blank" rel="noopener">CheckFPS</a>. Anything you add gets numbers for every resolution and preset straight away, worked out for your <b id="addCpu"></b>.</p>
        <div className="addgrid">
          <div className="box addpane">
            <div className="addhead"><h4 data-ic="games">Games <span className="mute" id="gCount"></span></h4></div>
            <label className="sbox" data-ic="search"><input className="search inp-wide" id="cfGq" type="search" placeholder="Search games, e.g. Counter-Strike 2" autoComplete="off" aria-label="Search games" /></label>
            <div className="cfres" id="cfGres" role="list"></div>
          </div>
          <div className="box addpane">
            <div className="addhead"><h4 data-ic="gpu">Graphics cards <span className="mute" id="cCount"></span></h4>
              <label className="chk"><input type="checkbox" id="cfLap" /> Laptop GPUs</label></div>
            <label className="sbox" data-ic="search"><input className="search inp-wide" id="cfCq" type="search" placeholder="Search cards, e.g. RTX 4060, RTX 5070" autoComplete="off" aria-label="Search graphics cards" /></label>
            <div className="cfres" id="cfCres" role="list"></div>
          </div>
        </div>
        <p className="msg" id="cfMsg" role="status"></p>
        <p className="mute text-[13px]">Not on CheckFPS? Add it by hand on the <button type="button" className="linkbtn" data-go="edit">Edit data</button> tab.</p>
      </div></section>

      {/* EDIT */}
      <section className="sec pad tabp" data-tab="edit"><div className="wrap">
        <h2 className="disp">Edit data</h2>
        <p className="lede">Change any number, add games or cards, and remove ones you don't need. Edits are saved in this browser straight away. To make them permanent, click <b>Download data.js</b> and replace the data.js file next to this page.</p>
        <div className="box mb-4.5">
          <div className="btns">
            <button className="btn" type="button" id="dlJs" data-ic="download">Download data.js</button>
            <button className="btn ghost" type="button" id="dlJson" data-ic="download">Export JSON</button>
            <label className="btn ghost inline-flex items-center" data-ic="upload">Import file<input type="file" id="imp" accept=".json,.js,application/json,text/javascript" hidden /></label>
            <button className="btn warnb" type="button" id="reset">Reset to data.js</button>
          </div>
          <p className="msg" id="fileMsg"></p>
        </div>
        <div className="ed">
          <div className="box">
            <h4 data-ic="edit">Edit FPS numbers</h4>
            <div className="form">
              <div className="r2"><label className="fld">Game<select className="sel" id="eGame"></select></label><label className="fld">Card<select className="sel" id="eCard"></select></label></div>
              <div className="eg" id="eGrid"></div>
              <p className="mute m-0 text-[13px]">Type a number such as 72, a range such as 60–69, or a cap such as 188+. Leave a box empty for "no figure". Pick <b>Your measurement</b> for numbers you tested yourself.</p>
              <div className="btns"><button className="btn" type="button" id="eSave">Save numbers</button></div>
              <p className="msg" id="eMsg"></p>
            </div>
          </div>
          <div className="box">
            <h4 data-ic="games">Add a game by hand</h4>
            <p className="mute m-0 mb-3 text-[13px]">For games that aren't on CheckFPS. To pick from CheckFPS instead, use the <button type="button" className="linkbtn" data-go="add">+ Add</button> tab.</p>
            <form className="form" id="addGame">
              <label className="fld">Name<input className="inp" id="agName" required maxLength={60} placeholder="e.g. Counter-Strike 2" /></label>
              <div className="r2"><label className="fld">Steam app ID (for artwork, optional)<input className="inp" id="agApp" inputMode="numeric" pattern="[0-9]*" placeholder="e.g. 730" /></label><label className="fld">Subtitle<input className="inp" id="agSub" maxLength={80} placeholder="Engine · year" /></label></div>
              <div className="fld">Preset names<div className="r4"><input className="inp" id="agP0" defaultValue="Low" /><input className="inp" id="agP1" defaultValue="Medium" /><input className="inp" id="agP2" defaultValue="High" /><input className="inp" id="agP3" defaultValue="Ultra" /></div></div>
              <label className="fld">Note<input className="inp" id="agNote" maxLength={300} placeholder="Anything worth knowing about this game" /></label>
              <label className="fld">Runs like (fills every card from this CheckFPS game; optional)<select className="sel" id="agLike"></select></label>
              <div className="btns"><button className="btn" type="submit">Add game</button></div>
              <p className="msg" id="agMsg"></p>
            </form>
            <h4 className="mt-[22px]" data-ic="gpu">Add a card by hand</h4>
            <form className="form" id="addCard">
              <div className="r2"><label className="fld">Name<input className="inp" id="acName" required maxLength={40} placeholder="e.g. RTX 4060" /></label><label className="fld">Video memory<input className="inp" id="acVram" maxLength={10} placeholder="8 GB" /></label></div>
              <label className="fld">Performs like (uses this CheckFPS card's scores; optional)<select className="sel" id="acLike"></select></label>
              <div className="row"><label className="fld">Colour<input className="inp" type="color" id="acColor" defaultValue="#ff7ac8" /></label><div className="btns self-end"><button className="btn" type="submit">Add card</button></div></div>
              <p className="msg" id="acMsg"></p>
            </form>
          </div>
          <div className="box">
            <h4 data-ic="gpu">Cards</h4>
            <div className="clist" id="clist"></div>
            <p className="mute text-[13px] mt-2.5">The radio button marks your current card; every comparison is measured against it.</p>
            <h4 className="mt-[22px]" data-ic="games">Games</h4>
            <div className="clist" id="glist"></div>
            <p className="msg" id="lMsg"></p>
          </div>
        </div>
      </div></section>

      {/* NOTES */}
      <section className="sec pad tabp" data-tab="notes"><div className="wrap">
        <h2 className="disp">Notes &amp; sources</h2>
        <p className="lede">Few of these numbers are measured. Every cell has a source tag; derived ones are drawn striped. CheckFPS gives identical tables to several games (PoE 1 and GTA V, Dota 2 and Valorant, PoE 2 and Elden Ring), so its estimates are a general GPU tier, not per-game tests. In CPU-heavy games, your processor can move results by up to 2×.</p>
        <div className="two">
          <div><h3 className="mt-0" data-ic="tag">Source tags</h3><dl className="tagdl" id="tagdl"></dl></div>
          <div><h3 className="mt-0" data-ic="layers">How the numbers were filled</h3><p className="mute m-0">When a source covered only some cells, the rest were worked out: halfway between presets (Interpolated), from 1080p by pixel count (Pixel-scaled: 1440p ≈ 0.56×, 4K ≈ 0.25×, usually pessimistic), or from a known gap between cards (Ratio-scaled). Fast cards are capped where the game or CPU stops scaling, shown as "300+".</p></div>
        </div>
        <h3 data-ic="gpu">Per card</h3>
        <div className="cardnotes" id="cardnotes"></div>
      </div></section>

      <footer className="pad"><div className="wrap" id="foot"></div></footer>

      <dialog id="dlg">
        <form method="dialog" className="form" id="dlgForm">
          <h4 id="dlgT">Edit</h4>
          <p className="mute mb-1 text-sm" id="dlgS"></p>
          <div className="r2"><label className="fld">FPS<input className="inp" id="dlgV" placeholder="e.g. 72, 60–69, 188+" /></label><label className="fld">Source<select className="sel" id="dlgK"></select></label></div>
          <div className="btns"><button className="btn" value="save" id="dlgSave">Save</button><button className="btn warnb" value="clear" type="submit" id="dlgClear">Clear</button><button className="btn ghost" value="cancel" formNoValidate>Cancel</button></div>
        </form>
      </dialog>
      <div id="tip" role="tooltip"></div>
    </>
  )
}
