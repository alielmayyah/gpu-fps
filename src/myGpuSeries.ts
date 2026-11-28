export const gameSeries = ['All games', 'DOOM', 'The Elder Scrolls'] as const
export type GameSeries = typeof gameSeries[number]

export const catalogSeries = new Map<string, { series: GameSeries; aliases: string }>([
  ['doom-eternal', { series: 'DOOM', aliases: 'Ancient Gods Part One Part Two Doom 2020' }],
  ['doom-the-dark-ages', { series: 'DOOM', aliases: 'Doom Dark Ages Doom 2025' }],
  ['oblivion-remastered', { series: 'The Elder Scrolls', aliases: 'TES IV Oblivion remake TES4' }],
])

type ExtraGame = [slug: string, name: string, app: number, aliases: string]
export const extraSeriesGames: [series: GameSeries, games: ExtraGame[]][] = [
  ['DOOM', [
    ['doom-doom-ii', 'DOOM + DOOM II', 2280, 'Doom 1993 Doom 2 1994 Ultimate Doom Final Doom Master Levels Legacy of Rust'],
    ['doom-64', 'DOOM 64', 1148590, 'Doom64'],
    ['doom-3', 'DOOM 3', 208200, 'Doom III BFG Edition Resurrection of Evil Lost Mission'],
    ['doom-2016', 'DOOM (2016)', 379720, 'Doom 4'],
    ['doom-vfr', 'DOOM VFR', 650000, 'Doom VR'],
  ]],
  ['The Elder Scrolls', [
    ['elder-scrolls-arena', 'The Elder Scrolls: Arena', 1812290, 'TES 1 TES1'],
    ['elder-scrolls-daggerfall', 'The Elder Scrolls II: Daggerfall', 1812390, 'TES 2 TES2'],
    ['elder-scrolls-battlespire', 'An Elder Scrolls Legend: Battlespire', 1812420, 'TES'],
    ['elder-scrolls-redguard', 'The Elder Scrolls Adventures: Redguard', 1812410, 'TES'],
    ['elder-scrolls-morrowind', 'The Elder Scrolls III: Morrowind', 22320, 'TES 3 TES3 Tribunal Bloodmoon'],
    ['elder-scrolls-oblivion', 'The Elder Scrolls IV: Oblivion', 22330, 'TES 4 TES4 Oblivion 2006 Shivering Isles Knights of the Nine'],
    ['elder-scrolls-skyrim', 'The Elder Scrolls V: Skyrim', 72850, 'TES 5 TES5 Skyrim 2011 Legendary Edition'],
    ['elder-scrolls-skyrim-se', 'Skyrim Special Edition', 489830, 'TES V Skyrim SE Anniversary Edition AE Dawnguard Hearthfire Dragonborn'],
    ['elder-scrolls-skyrim-vr', 'Skyrim VR', 611670, 'TES V virtual reality'],
    ['elder-scrolls-online', 'The Elder Scrolls Online', 306130, 'ESO Tamriel Unlimited'],
  ]],
]
