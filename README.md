# GPU FPS comparison

Your graphics card against any upgrade, in any game, at 1080p, 1440p and 4K. The numbers come from the [CheckFPS](https://checkfps.io) calculator, worked out for your own CPU and RAM. The page also finds the card for sale in the UK and Egypt and shows what your old one sells for. Built with React, TypeScript, Vite, Tailwind CSS v4, Sass, Zustand, and Zod.

The page opens on the **Upgrade** tab: pick the card you have and the card you want, and it shows how much faster the new card is and its FPS in every game at every resolution and preset, next to your card's. A card you only pick as the target isn't saved to your data unless you click **Add to my cards**. **Find prices** at the end takes you to the **Buy** tab.

The menu shows Upgrade, Buy, Compare, Games and Table; Overview, Add games & cards, Your PC, Edit data and Notes are under **More** (on phones every tab sits in one swipeable row).

The [GitHub Pages site](https://alielmayyah.github.io/gpu-fps/) builds from `main` and includes FPS comparisons and shop search links. Live prices and exchange rates require the local Vite server.

## Commands

```sh
npm install              # once
npm run dev              # live-reloading dev server at http://localhost:5173
npm run typecheck        # checks the TypeScript code
npm run build            # writes dist/index.html + dist/data.js + dist/checkfps.js
npm run preview          # serves the built dist/ folder
npm run update-checkfps  # re-downloads CheckFPS's games, cards and CPUs into public/checkfps.js
```

`dist/index.html` is a single self-contained file. Open it with a double-click; keep `data.js` and `checkfps.js` next to it. Opened that way it has the search links but no live prices; those need `npm run dev` or `npm run preview` (see [Prices](#prices)).

## Where things live

| Path | What |
| --- | --- |
| `public/checkfps.js` | CheckFPS calculator inputs (`window.CHECKFPS`): every GPU's benchmark scores, every game's weights and caps, the CPU list. |
| `public/data.js` | The games and cards on the page, your PC, and any numbers you typed yourself (`window.GPU_DATA`). |
| `tools/update-checkfps.mjs` | Refreshes `checkfps.js` from the CheckFPS site. |
| `tools/prices-server.mjs` | Live prices and the exchange rate, served at `/api/prices` and `/api/fx` by the dev and preview servers. |
| `vite.config.js` | Vite setup: single-file build, and plugs in the prices server (reads `EBAY_*` from `.env`). |
| `.env` | Your eBay developer key (not committed; `.gitignore` skips `.env` and `.env.*`). |
| `index.html`, `src/entry.tsx`, `src/App.tsx` | Vite entry and React application layout. |
| `src/Upgrade.tsx`, `src/Performance.tsx`, `src/Games.tsx`, `src/FpsTable.tsx` | React comparison views and controls. |
| `src/BuyHeader.tsx` | Buy and Sell card selectors and the swap control. |
| `src/state.ts`, `src/checkfps.ts` | Zustand app state, Zod data validation, and the FPS calculator. |
| `src/main.js` | Existing editor, catalogue, tab navigation, and persistence for data edits. |
| `src/prices.js` | Buy tab: shop search links (each with the shop's favicon), live prices, GBP ⇄ EGP converter, selling your old card. |
| `src/icons.js` | The inline SVG icon set, the NVIDIA badge and shop favicons. |
| `public/card-images.js` | Optional card photos (`window.CARD_IMAGES`, keyed by CheckFPS slug or card id). Without it, cards show their maker badge. |
| `src/styles/tailwind.css` | Tailwind import, `@theme` tokens, base and layout helpers. |
| `src/styles/*.scss` | Component styles as Sass partials, inside the `components` layer so utilities override them. |

## How the numbers work

A game or card with a `cf` slug in `data.js` (the part of its CheckFPS address, e.g. `rtx-3070`) gets its numbers from CheckFPS's own formula. The page runs that formula with the processor and RAM set on the **Your PC** tab (`pc.cpuSlug`, `pc.ramGb`), so the numbers match checkfps.io once you pick the same processor there. Change the processor or RAM on the page and every number is recalculated.

The **+ Add** tab lists all of CheckFPS's games and graphics cards. One click adds a game (with its artwork) or a card (with its own colour and toggle), and it gets numbers straight away. Games that CheckFPS doesn't list (Far Cry 3, for example) keep their own numbers; a card you add is scaled into them from the closest card by CheckFPS score.

## Editing numbers

Each FPS cell in `data.js` is a string: the number plus a source tag, e.g. `"65u"`. Tags: `c` CheckFPS, `u` your measurement, `m` measured, `e` estimate, `i` interpolated, `s` pixel-scaled, `r` ratio-scaled, `a` assumed. Ranges (`"60–69m"`), caps (`"188+c"`) and `null` (empty; filled from CheckFPS when possible) are allowed. Arrays are `[Low, Medium, High, Highest]`.

Anything you type yourself wins over CheckFPS. Edit in the page (**Edit data** tab, or **Edit numbers** in the table); edits are saved in the browser. **Download data.js** gives you a file to drop into `public/` (or `dist/`) to make them permanent.

Edits are kept in this browser's `localStorage`. Games and cards added to `data.js` later are merged into your saved edits, except ones you deleted on purpose. **Reset to data.js** on the **Edit data** tab throws away every browser edit and goes back to the file.

## Prices

Use **Change cards** on the Buy tab to pick either graphics card in place. **Swap buying and selling** reverses the price searches. These choices are saved separately from your Upgrade picks. **Use Upgrade cards** restores those defaults.

The **Buy** tab (also `#buy` or `#prices` in the address) searches for the card you picked (add a brand such as "Sapphire Pulse" to narrow it down), new, used or either:

- **United Kingdom:** eBay UK (live, sold, and cheapest first), CeX, Amazon UK, Facebook Marketplace, Gumtree, Google Shopping.
- **Egypt:** Dubizzle, Facebook Marketplace, Amazon.eg, Noon, Jumia, CompuMarts, Kimo Store, AHW Store, Sigma Computer, El Badr Group, Games2Egypt, Google Shopping, and a Google "price in Egypt" search.

**Open all** opens every link for a country in new tabs (allow pop-ups for the page). The list is the `LINKS` object in `src/prices.js`.

**Search live prices** lists matching listings, cheapest first, in pounds and Egyptian pounds. Laptops, whole PCs, empty boxes and faulty cards are left out unless you tick **Include laptops and parts**. Live prices come from `tools/prices-server.mjs`, which only runs under `npm run dev` and `npm run preview`; the built file opened from disk shows the links only. It fetches eBay UK, CompuMarts, Kimo Store, AHW Store, Noon, B.TECH, Sigma Computer, Elnekhely, Maximum Hardware, El Badr Group, Alfrensia, Up To Date, Egypt Laptop and Qarenly (which tracks many Egyptian shops, new and used). Sites that block automated requests (Dubizzle, Jumia, Amazon, eBay's own pages) are links only, on purpose: the server doesn't try to get around bot protection.

The **GBP ⇄ EGP** box converts either way at today's rate (from `/api/fx`). Type over the rate to use your own (bank or street); add a shipping / customs % to see the landed price in Egypt. Without the server, type the rate yourself; it's saved in the browser.

*What your card sells for*, at the bottom of the Buy tab, links eBay UK sold listings and Dubizzle for your current card, with live used prices when the server is running.

### eBay live prices

eBay is searched through its official Browse API, which needs a free developer key:

1. Sign in at [developer.ebay.com](https://developer.ebay.com) and open **Application Keys**.
2. Create a **Production** keyset and copy its App ID (Client ID) and Cert ID (Client Secret).
3. Put them in a `.env` file next to `package.json`:

   ```sh
   EBAY_CLIENT_ID=your-app-id
   EBAY_CLIENT_SECRET=your-cert-id
   ```

4. Restart `npm run dev` (or `npm run preview`).

Without the key, eBay shows **needs setup** in the live results and everything else still works.
