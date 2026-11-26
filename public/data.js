// GPU FPS data. Edit freely, or use the Edit tab on the page and click "Download data.js".
// Games and cards with a "cf" slug get their numbers from the CheckFPS calculator (checkfps.js),
// worked out for pc.cpuSlug and pc.ramGb. Cells you fill yourself (tag u) always win.
// Each FPS cell is the number followed by a one-letter source tag:
//   c CheckFPS, m Measured, e Estimate, i Interpolated, s Pixel-scaled, r Ratio-scaled, a Assumed, u Your measurement.
// Examples: "65u", "188+c" (capped), "60–69m" (a range), null (no figure / filled from CheckFPS).
// Each array is [Low, Medium, High, Highest] for that resolution.
window.GPU_DATA = {
 "version": 2,
 "updated": "2026-11-26",
 "resolutions": [
  "1080p",
  "1440p",
  "4K"
 ],
 "presetSlots": ["Low", "Medium", "High", "Highest"],
 "tags": {
  "m": "Measured",
  "e": "Estimate",
  "i": "Interpolated",
  "s": "Pixel-scaled",
  "r": "Ratio-scaled",
  "a": "Assumed",
  "u": "Your measurement",
  "c": "CheckFPS"
 },
 "pc": {
  "cpu": "AMD Ryzen 7 5800X",
  "gpu": "GTX 1050 Ti 4 GB",
  "ram": "32 GB Corsair DDR4-3600",
  "board": "MSI MPG B550 Gaming Plus (PCIe 4.0)",
  "storage": "2 TB NVMe · 1 TB HDD · 2 × 256 GB SSD",
  "monitor": "ASUS VG28UQL1A · 4K 3840 × 2160 · 144 Hz IPS",
  "os": "Windows 11",
  "cpuSlug": "ryzen-7-5800x",
  "ramGb": 32
 },
 "cards": [
  {
   "id": "gtx1050ti",
   "name": "GTX 1050 Ti",
   "vram": "4 GB",
   "color": "#a9b4c4",
   "yours": true,
   "note": "Your current card. GTA V Enhanced at 1080p is from your own gameplay recordings; everything else comes from the CheckFPS calculator.",
   "sources": [
    ["CheckFPS: GTX 1050 Ti", "https://checkfps.io/en/fps-calculator/marvel-rivals/gtx-1050-ti"]
   ],
   "cf": "gtx-1050-ti"
  },
  {
   "id": "rx5500xt",
   "name": "RX 5500 XT",
   "vram": "8 GB",
   "color": "#ff2e4d",
   "note": "CheckFPS does not list the RX 5500 XT, so it uses the CheckFPS scores halfway between the GTX 1650 Super and RX 590, which perform about the same. GTA V Enhanced at 1080p is from your own recordings.",
   "sources": [
    ["CheckFPS: GTX 1650 Super", "https://checkfps.io/en/fps-calculator/marvel-rivals/gtx-1650-super"],
    ["CheckFPS: RX 590", "https://checkfps.io/en/fps-calculator/marvel-rivals/rx-590"]
   ],
   "cfScores": [25, 18, 9]
  },
  {
   "id": "rtx3050",
   "name": "RTX 3050",
   "vram": "8 GB",
   "color": "#ffb020",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 3050", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-3050"]
   ],
   "cf": "rtx-3050"
  },
  {
   "id": "rtx2070",
   "name": "RTX 2070",
   "vram": "8 GB",
   "color": "#b18cff",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 2070", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-2070"]
   ],
   "cf": "rtx-2070"
  },
  {
   "id": "rx9060xt",
   "name": "RX 9060 XT",
   "vram": "16 GB",
   "color": "#37c8ff",
   "full": "AMD Radeon RX 9060 XT 16GB",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RX 9060 XT", "https://checkfps.io/en/fps-calculator/marvel-rivals/rx-9060-xt-16gb"]
   ],
   "cf": "rx-9060-xt-16gb"
  },
  {
   "id": "rtx3070",
   "name": "RTX 3070",
   "vram": "8 GB",
   "color": "#8be04e",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 3070", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-3070"]
   ],
   "cf": "rtx-3070"
  },
  {
   "id": "rtx5070",
   "name": "RTX 5070",
   "vram": "12 GB",
   "color": "#f2f2f7",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 5070", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-5070"]
   ],
   "cf": "rtx-5070"
  },
  {
   "id": "rx9070xt",
   "name": "RX 9070 XT",
   "vram": "16 GB",
   "color": "#ff6bd6",
   "full": "AMD Radeon RX 9070 XT 16GB",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RX 9070 XT", "https://checkfps.io/en/fps-calculator/marvel-rivals/rx-9070-xt"]
   ],
   "cf": "rx-9070-xt"
  }
 ],
 "games": [
  {
   "id": "gta-enhanced",
   "name": "GTA V Enhanced",
   "steamApp": 3240220,
   "sub": "DX12 edition · 2025",
   "presets": ["Low / Min", "Medium mix", "High", "Very High"],
   "note": "CheckFPS has a single GTA V entry, so Legacy and Enhanced show the same calculator numbers. The 1080p numbers for the GTX 1050 Ti and RX 5500 XT are your own recordings.",
   "notes": [],
   "sources": [
    ["CheckFPS: GTA V Enhanced", "https://checkfps.io/en/fps-calculator/gta-v"]
   ],
   "fps": {
    "gtx1050ti": {
     "1080p": ["89u", "77i", "65u", "47u"],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx5500xt": {
     "1080p": ["119–120u", "100i", "82u", "59u"],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx2070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9060xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9070xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    }
   },
   "cf": "gta-v"
  },
  {
   "id": "gta-legacy",
   "name": "GTA V Legacy",
   "steamApp": 271590,
   "sub": "DX11 original · 2015",
   "presets": ["Low / Normal", "Medium mix", "High", "Very High"],
   "note": "CheckFPS has a single GTA V entry, so these match GTA V Enhanced, except that Legacy is capped at 188 FPS by the engine.",
   "notes": [],
   "sources": [
    ["CheckFPS: GTA V Legacy", "https://checkfps.io/en/fps-calculator/gta-v"]
   ],
   "fps": {
    "gtx1050ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx5500xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx2070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9060xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9070xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    }
   },
   "cf": "gta-v",
   "cfCap": 188
  },
  {
   "id": "poe1",
   "name": "Path of Exile",
   "steamApp": 238960,
   "sub": "PoE 1 · CheckFPS, Core i5-13400",
   "presets": ["Low", "Medium", "High", "Ultra"],
   "note": "",
   "notes": [],
   "sources": [
    ["CheckFPS: Path of Exile", "https://checkfps.io/en/fps-calculator/path-of-exile"]
   ],
   "fps": {
    "gtx1050ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx5500xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx2070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9060xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9070xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    }
   },
   "cf": "path-of-exile"
  },
  {
   "id": "poe2",
   "name": "Path of Exile 2",
   "steamApp": 2694490,
   "sub": "CheckFPS, Core i5-13400",
   "presets": ["Low", "Medium", "High", "Ultra"],
   "note": "",
   "notes": [],
   "sources": [
    ["CheckFPS: Path of Exile 2", "https://checkfps.io/en/fps-calculator/path-of-exile-2"]
   ],
   "fps": {
    "gtx1050ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx5500xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx2070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9060xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9070xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    }
   },
   "cf": "path-of-exile-2"
  },
  {
   "id": "dota2",
   "name": "Dota 2",
   "steamApp": 570,
   "sub": "CheckFPS, Core i5-13400",
   "presets": ["Low", "Medium", "High", "Ultra"],
   "note": "",
   "notes": [],
   "sources": [
    ["CheckFPS: Dota 2", "https://checkfps.io/en/fps-calculator/dota-2"]
   ],
   "fps": {
    "gtx1050ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx5500xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx2070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9060xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9070xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    }
   },
   "cf": "dota-2"
  },
  {
   "id": "fc3",
   "name": "Far Cry 3",
   "steamApp": 220240,
   "sub": "DX9 / DX11 · 2012",
   "presets": ["Low", "Medium", "High", "Ultra"],
   "note": "Far Cry 3 is not on CheckFPS, so it keeps the earlier estimates. Built from a single calculator estimate (1050 Ti, 1080p Ultra). Other presets follow PoE 1’s preset curve; the RX uses the ~1.6× gap seen in other games. Treat the whole table as a rough guess.",
   "notes": [
    "The pc-builds.com estimate is with a Core i3-8100; another page on the same site gives 25 FPS for the same pairing.",
    "The RX 5500 XT measures 80–83 FPS at 1080p Ultra in the much heavier Far Cry 5 and New Dawn, which supports Far Cry 3 running well above 60.",
    "For real numbers, read the on-screen counter in the YouTube recordings below."
   ],
   "sources": [
    ["pc-builds.com", "https://pc-builds.com/fps-calculator/result/0O30VZ04v/core-i3-8100/geforce-gtx-1050-ti/far-cry-3/"],
    ["YouTube: 1050 Ti + i3-8100", "https://www.youtube.com/watch?v=jb3kT-pIfPs"],
    ["YouTube: 1050 Ti + Ryzen 3 1300X", "https://www.youtube.com/watch?v=ECAxY6W4Z_U"],
    ["Tom’s Hardware (Far Cry 5)", "https://www.tomshardware.com/reviews/amd-radeon-rx-5500-xt-4gb/2"]
   ],
   "fps": {
    "gtx1050ti": {
     "1080p": ["122r", "94r", "73r", "56e"],
     "1440p": ["68s", "53s", "41s", "31s"],
     "4K": ["31s", "24s", "18s", "14s"]
    },
    "rx5500xt": {
     "1080p": ["195r", "150r", "117r", "90r"],
     "1440p": ["109s", "84s", "66s", "50s"],
     "4K": ["49s", "38s", "29s", "23s"]
    },
    "rtx3050": {
     "1080p": ["200+r", "195r", "152r", "117r"],
     "1440p": ["142r", "109r", "86r", "65r"],
     "4K": ["64r", "49r", "38r", "30r"]
    },
    "rtx2070": {
     "1080p": ["200+r", "200+r", "200+r", "162r"],
     "1440p": ["196r", "151r", "119r", "90r"],
     "4K": ["88r", "68r", "52r", "41r"]
    },
    "rx9060xt": {
     "1080p": ["200+r", "200+r", "200+r", "200+r"],
     "1440p": ["200+r", "200+r", "165r", "125r"],
     "4K": ["123r", "95r", "73r", "58r"]
    },
    "rtx3070": {
     "1080p": ["200+r", "200+r", "200+r", "200+r"],
     "1440p": ["200+r", "200+r", "172r", "130r"],
     "4K": ["127r", "99r", "75r", "60r"]
    },
    "rtx5070": {
     "1080p": ["200+r", "200+r", "200+r", "200+r"],
     "1440p": ["200+r", "200+r", "200+r", "200+r"],
     "4K": ["197r", "152r", "117r", "93r"]
    },
    "rx9070xt": {
     "1080p": ["200+r", "200+r", "200+r", "200+r"],
     "1440p": ["200+r", "200+r", "200+r", "200+r"],
     "4K": ["200+r", "181r", "139r", "110r"]
    }
   }
  },
  {
   "id": "minecraft",
   "name": "Minecraft",
   "posterCss": "repeating-linear-gradient(90deg,rgba(0,0,0,.08) 0 12.5%,transparent 12.5% 25%),repeating-linear-gradient(0deg,rgba(0,0,0,.08) 0 8%,transparent 8% 16%),linear-gradient(180deg,#7cc0ff 0 38%,#6cb33f 38% 50%,#4f8a2c 50% 54%,#8b5a2b 54% 80%,#6b6b6b 80%)",
   "steamApp": null,
   "sub": "Java Edition · vanilla, no shaders · CheckFPS, Core i5-13400",
   "presets": ["Low", "Medium", "High", "Ultra"],
   "note": "Minecraft Java is limited mostly by the CPU and render distance, so faster cards gain less here.",
   "notes": [],
   "sources": [
    ["CheckFPS: Minecraft", "https://checkfps.io/en/fps-calculator/minecraft"]
   ],
   "bannerCss": "linear-gradient(180deg,#5aa8f0 0%,#9fd3ff 52%,#6cb33f 52%,#4f8a2c 60%,#8b5a2b 60%,#5e3c1c 100%)",
   "fps": {
    "gtx1050ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx5500xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx2070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9060xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9070xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    }
   },
   "cf": "minecraft"
  },
  {
   "id": "marvel-rivals",
   "name": "Marvel Rivals",
   "steamApp": 2767030,
   "sub": "Unreal Engine 5 · 2024",
   "presets": ["Low", "Medium", "High", "Ultra"],
   "note": "",
   "notes": [],
   "sources": [
    ["CheckFPS: Marvel Rivals", "https://checkfps.io/en/fps-calculator/marvel-rivals"]
   ],
   "fps": {
    "gtx1050ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx5500xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx2070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9060xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9070xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    }
   },
   "cf": "marvel-rivals"
  },
  {
   "id": "valorant",
   "name": "Valorant",
   "steamApp": null,
   "sub": "Unreal Engine 4 · 2020 · CheckFPS, Core i5-13400",
   "presets": ["Low", "Medium", "High", "Ultra"],
   "note": "",
   "notes": [],
   "sources": [
    ["CheckFPS: Valorant", "https://checkfps.io/en/fps-calculator/valorant"]
   ],
   "posterCss": "linear-gradient(140deg,#ff4655 0 46%,#0f1923 46% 100%)",
   "bannerCss": "linear-gradient(115deg,#0f1923 0%,#0f1923 58%,#ff4655 58%,#bd3944 100%)",
   "fps": {
    "gtx1050ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx5500xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx2070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9060xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9070xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    }
   },
   "cf": "valorant"
  },
  {
   "id": "rdr2",
   "name": "Red Dead Redemption 2",
   "steamApp": 1174180,
   "sub": "RAGE engine · 2019",
   "presets": ["Low", "Medium", "High", "Ultra"],
   "note": "",
   "notes": [],
   "sources": [
    ["CheckFPS: Red Dead Redemption 2", "https://checkfps.io/en/fps-calculator/red-dead-redemption-2"]
   ],
   "fps": {
    "gtx1050ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx5500xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx2070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9060xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9070xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    }
   },
   "cf": "red-dead-redemption-2"
  },
  {
   "id": "fc6",
   "name": "Far Cry 6",
   "steamApp": 2369390,
   "sub": "Dunia engine · 2021",
   "presets": ["Low", "Medium", "High", "Ultra"],
   "note": "",
   "notes": [],
   "sources": [
    ["CheckFPS: Far Cry 6", "https://checkfps.io/en/fps-calculator/far-cry-6"]
   ],
   "fps": {
    "gtx1050ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx5500xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx2070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9060xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9070xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    }
   },
   "cf": "far-cry-6"
  },
  {
   "id": "cp2077",
   "name": "Cyberpunk 2077",
   "steamApp": 1091500,
   "sub": "REDengine 4 · 2020 · ray tracing off",
   "presets": ["Low", "Medium", "High", "Ultra"],
   "note": "",
   "notes": [],
   "sources": [
    ["CheckFPS: Cyberpunk 2077", "https://checkfps.io/en/fps-calculator/cyberpunk-2077"]
   ],
   "fps": {
    "gtx1050ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx5500xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx2070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9060xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9070xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    }
   },
   "cf": "cyberpunk-2077"
  },
  {
   "id": "elden",
   "name": "Elden Ring",
   "steamApp": 1245620,
   "sub": "FromSoftware · 2022 · locked to 60 FPS",
   "presets": ["Low", "Medium", "High", "Maximum"],
   "note": "Elden Ring is capped at 60 FPS, so anything that reaches it shows as 60+.",
   "notes": [],
   "sources": [
    ["CheckFPS: Elden Ring", "https://checkfps.io/en/fps-calculator/elden-ring"]
   ],
   "fps": {
    "gtx1050ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx5500xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx2070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9060xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9070xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    }
   },
   "cf": "elden-ring"
  },
  {
   "id": "diablo4",
   "name": "Diablo IV",
   "steamApp": 2344520,
   "sub": "Blizzard · 2023",
   "presets": ["Low", "Medium", "High", "Ultra"],
   "note": "",
   "notes": [],
   "sources": [
    ["CheckFPS: Diablo IV", "https://checkfps.io/en/fps-calculator/diablo-4"]
   ],
   "fps": {
    "gtx1050ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx5500xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx2070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9060xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9070xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    }
   },
   "cf": "diablo-4"
  },
  {
   "id": "fortnite",
   "name": "Fortnite",
   "steamApp": null,
   "sub": "Unreal Engine 5 · DX12 · CheckFPS, Core i5-13400",
   "presets": ["Low", "Medium", "High", "Epic"],
   "note": "",
   "notes": [],
   "sources": [
    ["CheckFPS: Fortnite", "https://checkfps.io/en/fps-calculator/fortnite"]
   ],
   "posterCss": "linear-gradient(165deg,#2f6bff 0 42%,#7b3cff 42% 74%,#ffcf3d 74%)",
   "bannerCss": "linear-gradient(115deg,#1a2a6c 0%,#2f6bff 45%,#7b3cff 45%,#5a24c9 80%,#ffcf3d 80%)",
   "fps": {
    "gtx1050ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx5500xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx2070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9060xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9070xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    }
   },
   "cf": "fortnite"
  },
  {
   "id": "007-first-light",
   "name": "007 First Light",
   "steamApp": 3768760,
   "poster": false,
   "sub": "IO Interactive · Glacier engine · 2026 · ray tracing off",
   "presets": ["Low", "Medium", "High", "Ultra"],
   "note": "",
   "notes": [],
   "sources": [
    ["CheckFPS: 007 First Light", "https://checkfps.io/en/fps-calculator/007-first-light"]
   ],
   "posterCss": "radial-gradient(circle at 50% 40%,#f4f4f6 0 7%,#0b0b0e 7.6% 11%,#c9c9cf 11.4% 12.4%,#0b0b0e 12.8% 17%,#8a8a92 17.4% 18%,transparent 18.6%),radial-gradient(circle at 50% 40%,#3a0d12 0%,#0b0b0e 60%)",
   "bannerCss": "linear-gradient(120deg,#0b0b0e,#2a0a10)",
   "fps": {
    "gtx1050ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx5500xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx2070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9060xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rx9070xt": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    }
   },
   "cf": "007-first-light"
  }
 ]
};
