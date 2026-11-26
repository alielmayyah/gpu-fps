# GPU FPS comparison

Your graphics card against any upgrade, in any game, at 1080p, 1440p and 4K. The numbers come from the [CheckFPS](https://checkfps.io) calculator, worked out for your own CPU and RAM. Built with Vite, Tailwind CSS v4 and Sass.

## Commands

```sh
npm install              # once
npm run dev              # live-reloading dev server at http://localhost:5173
npm run build            # writes dist/index.html + dist/data.js + dist/checkfps.js
npm run preview          # serves the built dist/ folder
npm run update-checkfps  # re-downloads CheckFPS's games, cards and CPUs into public/checkfps.js
```

`dist/index.html` is a single self-contained file. Open it with a double-click; keep `data.js` and `checkfps.js` next to it.

## Where things live

| Path | What |
| --- | --- |
| `public/checkfps.js` | CheckFPS calculator inputs (`window.CHECKFPS`): every GPU's benchmark scores, every game's weights and caps, the CPU list. |
| `public/data.js` | The games and cards on the page, your PC, and any numbers you typed yourself (`window.GPU_DATA`). |
| `tools/update-checkfps.mjs` | Refreshes `checkfps.js` from the CheckFPS site. |
| `index.html` | Page markup (Tailwind utilities for layout). |
| `src/main.js` | App logic: the CheckFPS formula, tabs, table, compare, games, add, editor. |
| `src/styles/tailwind.css` | Tailwind import, `@theme` tokens, base and layout helpers. |
| `src/styles/*.scss` | Component styles as Sass partials, inside the `components` layer so utilities override them. |

## How the numbers work

A game or card with a `cf` slug in `data.js` (the part of its CheckFPS address, e.g. `rtx-3070`) gets its numbers from CheckFPS's own formula. The page runs that formula with the processor and RAM set on the **Your PC** tab (`pc.cpuSlug`, `pc.ramGb`), so the numbers match checkfps.io once you pick the same processor there. Change the processor or RAM on the page and every number is recalculated.

The **+ Add** tab lists all of CheckFPS's games and graphics cards. One click adds a game (with its artwork) or a card (with its own colour and toggle), and it gets numbers straight away. Games that CheckFPS doesn't list (Far Cry 3, for example) keep their own numbers; a card you add is scaled into them from the closest card by CheckFPS score.

## Editing numbers

Each FPS cell in `data.js` is a string: the number plus a source tag, e.g. `"65u"`. Tags: `c` CheckFPS, `u` your measurement, `m` measured, `e` estimate, `i` interpolated, `s` pixel-scaled, `r` ratio-scaled, `a` assumed. Ranges (`"60–69m"`), caps (`"188+c"`) and `null` (empty; filled from CheckFPS when possible) are allowed. Arrays are `[Low, Medium, High, Highest]`.

Anything you type yourself wins over CheckFPS. Edit in the page (**Edit data** tab, or **Edit numbers** in the table); edits are saved in the browser. **Download data.js** gives you a file to drop into `public/` (or `dist/`) to make them permanent.
