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
   "id": "rtx3060",
   "name": "RTX 3060",
   "vram": "12 GB",
   "color": "#c2f04e",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 3060", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-3060"]
   ],
   "cf": "rtx-3060"
  },
  {
   "id": "rtx3060ti",
   "name": "RTX 3060 Ti",
   "vram": "8 GB",
   "color": "#ff7ac8",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 3060 Ti", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-3060-ti"]
   ],
   "cf": "rtx-3060-ti"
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
   "id": "rtx3070ti",
   "name": "RTX 3070 Ti",
   "vram": "8 GB",
   "color": "#2ee6a6",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 3070 Ti", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-3070-ti"]
   ],
   "cf": "rtx-3070-ti"
  },
  {
   "id": "rtx3080",
   "name": "RTX 3080",
   "vram": "10 GB",
   "color": "#ff5c7a",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 3080", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-3080"]
   ],
   "cf": "rtx-3080"
  },
  {
   "id": "rtx3080ti",
   "name": "RTX 3080 Ti",
   "vram": "12 GB",
   "color": "#e07aff",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 3080 Ti", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-3080-ti"]
   ],
   "cf": "rtx-3080-ti"
  },
  {
   "id": "rtx-4050-laptop",
   "name": "RTX 4050 Laptop",
   "vram": "6 GB",
   "color": "#b8a6ff",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 4050 Laptop", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-4050-laptop"],
    ["NVIDIA: RTX 4050 Laptop GPU specifications", "https://www.nvidia.com/en-us/geforce/laptops/40-series/"]
   ],
   "cf": "rtx-4050-laptop"
  },
  {
   "id": "rtx4060",
   "name": "RTX 4060",
   "vram": "8 GB",
   "color": "#7aa2ff",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 4060", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-4060"]
   ],
   "cf": "rtx-4060"
  },
  {
   "id": "rtx4060ti",
   "name": "RTX 4060 Ti",
   "vram": "8 GB",
   "color": "#4dd0ff",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 4060 Ti", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-4060-ti"]
   ],
   "cf": "rtx-4060-ti"
  },
  {
   "id": "rtx-4060-ti-16gb",
   "name": "RTX 4060 Ti 16GB",
   "vram": "16 GB",
   "color": "#b784ef",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 4060 Ti 16GB", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-4060-ti-16gb"]
   ],
   "cf": "rtx-4060-ti-16gb"
  },
  {
   "id": "rtx4070",
   "name": "RTX 4070",
   "vram": "12 GB",
   "color": "#ff8a3d",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 4070", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-4070"]
   ],
   "cf": "rtx-4070"
  },
  {
   "id": "rtx4070super",
   "name": "RTX 4070 Super",
   "vram": "12 GB",
   "color": "#9dff9d",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 4070 Super", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-4070-super"]
   ],
   "cf": "rtx-4070-super"
  },
  {
   "id": "rtx5050",
   "name": "RTX 5050",
   "vram": "8 GB",
   "color": "#4ee0c1",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 5050", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-5050"]
   ],
   "cf": "rtx-5050"
  },
  {
   "id": "rtx5060",
   "name": "RTX 5060",
   "vram": "8 GB",
   "color": "#7aa2ff",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 5060", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-5060"]
   ],
   "cf": "rtx-5060"
  },
  {
   "id": "rtx5060ti",
   "name": "RTX 5060 Ti",
   "vram": "16 GB",
   "color": "#ffd24d",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 5060 Ti", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-5060-ti"]
   ],
   "cf": "rtx-5060-ti"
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
   "id": "rtx-3080-12gb",
   "name": "RTX 3080 12GB",
   "vram": "12 GB",
   "color": "#e8bc73",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 3080 12GB", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-3080-12gb"]
   ],
   "cf": "rtx-3080-12gb"
  },
  {
   "id": "rtx-3090",
   "name": "RTX 3090",
   "vram": "24 GB",
   "color": "#be7dfb",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 3090", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-3090"]
   ],
   "cf": "rtx-3090"
  },
  {
   "id": "rtx-3090-ti",
   "name": "RTX 3090 Ti",
   "vram": "24 GB",
   "color": "#e556a5",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 3090 Ti", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-3090-ti"]
   ],
   "cf": "rtx-3090-ti"
  },
  {
   "id": "rtx-4070-ti",
   "name": "RTX 4070 Ti",
   "vram": "12 GB",
   "color": "#f2974a",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 4070 Ti", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-4070-ti"]
   ],
   "cf": "rtx-4070-ti"
  },
  {
   "id": "rtx-4070-ti-super",
   "name": "RTX 4070 Ti Super",
   "vram": "16 GB",
   "color": "#ea89ac",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 4070 Ti Super", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-4070-ti-super"]
   ],
   "cf": "rtx-4070-ti-super"
  },
  {
   "id": "rtx-4080",
   "name": "RTX 4080",
   "vram": "16 GB",
   "color": "#70c19e",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 4080", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-4080"]
   ],
   "cf": "rtx-4080"
  },
  {
   "id": "rtx-4080-laptop",
   "name": "RTX 4080 Laptop",
   "vram": "12 GB",
   "color": "#40b2e5",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 4080 Laptop", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-4080-laptop"],
    ["NVIDIA: Laptop GPU specifications", "https://www.nvidia.com/en-us/geforce/laptops/40-series/"]
   ],
   "cf": "rtx-4080-laptop"
  },
  {
   "id": "rtx-4080-super",
   "name": "RTX 4080 Super",
   "vram": "16 GB",
   "color": "#e5b4f1",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 4080 Super", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-4080-super"]
   ],
   "cf": "rtx-4080-super"
  },
  {
   "id": "rtx-4090",
   "name": "RTX 4090",
   "vram": "24 GB",
   "color": "#c6cf67",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 4090", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-4090"]
   ],
   "cf": "rtx-4090"
  },
  {
   "id": "rtx-4090-laptop",
   "name": "RTX 4090 Laptop",
   "vram": "16 GB",
   "color": "#91c4f5",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 4090 Laptop", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-4090-laptop"],
    ["NVIDIA: Laptop GPU specifications", "https://www.nvidia.com/en-us/geforce/laptops/40-series/"]
   ],
   "cf": "rtx-4090-laptop"
  },
  {
   "id": "rtx-5060-ti-8gb",
   "name": "RTX 5060 Ti 8GB",
   "vram": "8 GB",
   "color": "#fc7988",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 5060 Ti 8GB", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-5060-ti-8gb"]
   ],
   "cf": "rtx-5060-ti-8gb"
  },
  {
   "id": "rtx-5070-laptop",
   "name": "RTX 5070 Laptop",
   "vram": "8 GB",
   "color": "#a1d978",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM. CheckFPS models the 8 GB version.",
   "sources": [
    ["CheckFPS: RTX 5070 Laptop", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-5070-laptop"],
    ["NVIDIA: Laptop GPU specifications", "https://www.nvidia.com/en-us/geforce/laptops/compare/"]
   ],
   "cf": "rtx-5070-laptop"
  },
  {
   "id": "rtx-5070-ti",
   "name": "RTX 5070 Ti",
   "vram": "16 GB",
   "color": "#63d1ba",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 5070 Ti", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-5070-ti"]
   ],
   "cf": "rtx-5070-ti"
  },
  {
   "id": "rtx-5070-ti-laptop",
   "name": "RTX 5070 Ti Laptop",
   "vram": "12 GB",
   "color": "#f5a0a0",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 5070 Ti Laptop", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-5070-ti-laptop"],
    ["NVIDIA: Laptop GPU specifications", "https://www.nvidia.com/en-us/geforce/laptops/compare/"]
   ],
   "cf": "rtx-5070-ti-laptop"
  },
  {
   "id": "rtx-5080",
   "name": "RTX 5080",
   "vram": "16 GB",
   "color": "#82a2f0",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 5080", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-5080"]
   ],
   "cf": "rtx-5080"
  },
  {
   "id": "rtx-5080-laptop",
   "name": "RTX 5080 Laptop",
   "vram": "16 GB",
   "color": "#e0a3ff",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 5080 Laptop", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-5080-laptop"],
    ["NVIDIA: Laptop GPU specifications", "https://www.nvidia.com/en-us/geforce/laptops/compare/"]
   ],
   "cf": "rtx-5080-laptop"
  },
  {
   "id": "rtx-5090",
   "name": "RTX 5090",
   "vram": "32 GB",
   "color": "#6dc5cc",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 5090", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-5090"]
   ],
   "cf": "rtx-5090"
  },
  {
   "id": "rtx-5090-laptop",
   "name": "RTX 5090 Laptop",
   "vram": "24 GB",
   "color": "#f8dc96",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RTX 5090 Laptop", "https://checkfps.io/en/fps-calculator/marvel-rivals/rtx-5090-laptop"],
    ["NVIDIA: Laptop GPU specifications", "https://www.nvidia.com/en-us/geforce/laptops/compare/"]
   ],
   "cf": "rtx-5090-laptop"
  },
  {
   "id": "rx-9060-xt-8gb",
   "name": "RX 9060 XT 8GB",
   "vram": "8 GB",
   "color": "#c89f6a",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RX 9060 XT 8GB", "https://checkfps.io/en/fps-calculator/marvel-rivals/rx-9060-xt-8gb"]
   ],
   "cf": "rx-9060-xt-8gb"
  },
  {
   "id": "rx-9060-xt-16gb",
   "name": "RX 9060 XT 16GB",
   "vram": "16 GB",
   "color": "#f97373",
   "note": "All numbers come from the CheckFPS calculator, worked out for your CPU and RAM.",
   "sources": [
    ["CheckFPS: RX 9060 XT 16GB", "https://checkfps.io/en/fps-calculator/marvel-rivals/rx-9060-xt-16gb"]
   ],
   "cf": "rx-9060-xt-16gb"
  }
 ],
 "games": [
  {
   "id": "gta-enhanced",
   "name": "GTA V Enhanced",
   "steamApp": 3240220,
   "sub": "DX12 edition · 2025",
   "presets": ["Low / Min", "Medium mix", "High", "Very High"],
   "note": "Numbers from the CheckFPS GTA V calculator (checkfps.io/en/fps-calculator/gta-v), worked out for your CPU and RAM. CheckFPS has one GTA V entry, so Legacy shows the same numbers.",
   "notes": [],
   "sources": [
    ["CheckFPS: GTA V Enhanced", "https://checkfps.io/en/fps-calculator/gta-v"]
   ],
   "fps": {
    "rtx5060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070super": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "gtx1050ti": {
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
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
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
   "note": "Numbers from the CheckFPS GTA V calculator (checkfps.io/en/fps-calculator/gta-v), the same as GTA V Enhanced, since CheckFPS has one GTA V entry for both versions.",
   "notes": [],
   "sources": [
    ["CheckFPS: GTA V Legacy", "https://checkfps.io/en/fps-calculator/gta-v"]
   ],
   "fps": {
    "rtx5060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070super": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "gtx1050ti": {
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
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    }
   },
   "cf": "gta-v"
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
    "rtx5060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070super": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "gtx1050ti": {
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
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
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
    "rtx5060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070super": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "gtx1050ti": {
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
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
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
    "rtx5060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070super": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "gtx1050ti": {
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
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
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
   "note": "Far Cry 3 is not on CheckFPS, so it keeps the earlier estimates. Built from a single calculator estimate (1050 Ti, 1080p Ultra). Other presets follow PoE 1’s preset curve; other cards are scaled from the 1050 Ti. Treat the whole table as a rough guess.",
   "notes": [
    "The pc-builds.com estimate is with a Core i3-8100; another page on the same site gives 25 FPS for the same pairing.",
    "For real numbers, read the on-screen counter in the YouTube recordings below."
   ],
   "sources": [
    ["pc-builds.com", "https://pc-builds.com/fps-calculator/result/0O30VZ04v/core-i3-8100/geforce-gtx-1050-ti/far-cry-3/"],
    ["YouTube: 1050 Ti + i3-8100", "https://www.youtube.com/watch?v=jb3kT-pIfPs"],
    ["YouTube: 1050 Ti + Ryzen 3 1300X", "https://www.youtube.com/watch?v=ECAxY6W4Z_U"]
   ],
   "fps": {
    "rtx5060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070super": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "gtx1050ti": {
     "1080p": ["122r", "94r", "73r", "56e"],
     "1440p": ["68s", "53s", "41s", "31s"],
     "4K": ["31s", "24s", "18s", "14s"]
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
    "rtx3070": {
     "1080p": ["200+r", "200+r", "200+r", "200+r"],
     "1440p": ["200+r", "200+r", "172r", "130r"],
     "4K": ["127r", "99r", "75r", "60r"]
    },
    "rtx3070ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
     "1080p": ["200+r", "200+r", "200+r", "200+r"],
     "1440p": ["200+r", "200+r", "200+r", "200+r"],
     "4K": ["197r", "152r", "117r", "93r"]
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
    "rtx5060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070super": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "gtx1050ti": {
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
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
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
    "rtx5060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070super": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "gtx1050ti": {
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
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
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
    "rtx5060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070super": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "gtx1050ti": {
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
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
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
    "rtx5060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070super": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "gtx1050ti": {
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
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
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
    "rtx5060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070super": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "gtx1050ti": {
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
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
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
    "rtx5060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070super": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "gtx1050ti": {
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
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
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
    "rtx5060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070super": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "gtx1050ti": {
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
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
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
    "rtx5060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070super": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "gtx1050ti": {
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
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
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
    "rtx5060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070super": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "gtx1050ti": {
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
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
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
    "rtx5060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5050": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3080": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4070super": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx4060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3060": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "gtx1050ti": {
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
    "rtx3070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx3070ti": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    },
    "rtx5070": {
     "1080p": [null, null, null, null],
     "1440p": [null, null, null, null],
     "4K": [null, null, null, null]
    }
   },
   "cf": "007-first-light"
  },
  {
   "id": "battlefield-6",
   "name": "Battlefield 6",
   "steamApp": 2807960,
   "sub": "2025",
   "presets": ["Low", "Medium", "High", "Ultra"],
   "note": "FPS estimates use the CheckFPS calculator with your selected CPU and RAM.",
   "sources": [
    ["CheckFPS: Battlefield 6", "https://checkfps.io/en/fps-calculator/battlefield-6"]
   ],
   "fps": {},
   "cf": "battlefield-6"
  }
 ]
};
