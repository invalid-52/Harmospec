# HARMOSPEC — Premium Color Harmony Intelligence Experience

A specialized, production-quality visual color intelligence tool and laboratory for designers, creative technologists, and developers.

Turn one base color into an entire chromatic visual system.

---

## Brand Identity
- **HARMOSPEC** (`HARMO` + `SPEC`: Harmony & Specification)
- **Descriptor**: COLOR HARMONY INTELLIGENCE
- **Studio**: © 2026 RHLIVERSE

---

## Features

### 1. Hero Color Workspace & Instrument
- **Retina HiDPI Color Wheel**: Canvas-rendered 360° chromatic ring with central active aperture and tactile specular details.
- **Harmonic Overlay Mode**: Hovering over any harmony card highlights the exact geometric chords, arcs, and satellite angles directly on the color wheel canvas.
- **Active Color Stage**: Dynamic color classification (e.g. `Vivid Cobalt`, `Iris`, `Vivid Mint`), contrast-aware typography, and prominent HEX badge.
- **Discrete Copyable Chips**: One-tap copy with inline feedback for **HEX**, **RGB**, **HSL**, and **HSV**.
- **Validated Input & Controls**: Auto-prefixed `#` HEX input, browser native EyeDropper sampling, smooth randomizer (`R`), reset to default (`#6366F1`), and favorites bookmarking (`F`).
- **Recent Colors Strip**: Horizontal scrollable palette history with hover tooltips and instant restoration.

### 2. Visual Harmony Laboratory
Seven precision algorithmic harmony compositions:
- **Complementary**: 180° direct split (`BASE ───────── 180° ───────── COMPLEMENT`)
- **Analogous**: ±30° adjacent flowing spectrum (`-30° ← BASE → +30°`)
- **Triadic**: 120° equilateral triad (`BASE ↙ 120° ↘ 240°`)
- **Split Complementary**: 150° & 210° flanked complementaries
- **Square**: 90° isometric 4-point balance
- **Tetradic**: Double complement rectangular pairs (60° & 180°)
- **Monochromatic**: 5-tier tonal luminosity scale (`Tint +30%` down to `Shade -30%`)

Each swatch features:
- Dynamic WCAG contrast calculation on all text
- Visual `"BASE"` indicator badge
- Single-click to copy HEX
- Promote button to instantly make any swatch the new base color

### 3. Contrast Intelligence (WCAG 2.1)
- Quantitative contrast ratios against Pure White (`#FFFFFF`), Absolute Black (`#000000`), and Complementary hue.
- WCAG compliance level badges: `AAA`, `AA`, `AA Large`, `Fail`.
- Readability guidance for body text, headings, and graphical interface elements.
- Interactive Typography Sandbox with real-time text input previewed on both Light and Dark backgrounds.

### 4. Color Vision Accessibility Simulator
Accurate matrix transformations simulating atypical color perception:
- **Normal Vision** (Trichromacy)
- **Deuteranopia** (Green-blind / M-cone, ~5% males)
- **Protanopia** (Red-blind / L-cone, ~1% males)
- **Tritanopia** (Blue-blind / S-cone, rare)
- **Achromatopsia** (Complete Monochromacy / Rod vision)

### 5. Developer Export Suite
- **CSS Custom Properties**: `:root { --color-base: ...; --color-complementary-1: ...; }`
- **Tailwind CSS**: `theme.extend.colors` ready-to-paste configuration
- **JSON Schema**: Formatted metadata payload with timestamp and color coordinates
- **SVG Palette Strip**: Clean vector graphic swatch representation
- **File Downloads**: Direct client-side download for `harmospec-palette.css` and `harmospec-palette.json`
- **Shareable URL**: Automatic hash persistence (`/#6366f1`)

### 6. Keyboard Shortcuts
| Key | Action |
| --- | --- |
| <kbd>R</kbd> | Randomize chromatic specimen |
| <kbd>C</kbd> | Copy active color HEX |
| <kbd>F</kbd> | Toggle current color as favorite |
| <kbd>E</kbd> | Open developer export suite |
| <kbd>V</kbd> | Open color vision simulator |
| <kbd>←</kbd> / <kbd>→</kbd> | Nudge hue by ±5° on color wheel |
| <kbd>?</kbd> | View keyboard shortcuts cheat sheet |
| <kbd>Esc</kbd> | Close any open modal or drawer |

---

## Privacy & Performance
- **100% Client-side**: Zero telemetry, no external databases, no tracker scripts.
- **Fast & Lightweight**: Built on Vite 6 and React 19.
- **Subtle Ambient Atmosphere**: Dynamic CSS variable injection without disruptive layout thrashing.

---

## Development

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build production bundle
npm run build
```

---

© 2026 HARMOSPEC • Crafted by RHLIVERSE
