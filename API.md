# API Reference — Ixmiqora Palette

Ixmiqora Palette is a vanilla-ES-module application. The public, importable API lives in the
`js/` directory. Everything below is a static method or exported function you can import in your
own modules or tests, for example:

```js
import { ColorEngine } from './js/color-engine.js';
ColorEngine.contrastRatio('#0f172a', '#ffffff'); // 17.4...
```

## `ColorEngine` — `js/color-engine.js`

The color-math core. All methods are **static** and **pure** (no side effects, no DOM).

### Parsing & conversion

| Method | Returns | Notes |
| --- | --- | --- |
| `ColorEngine.normalizeHex(v)` | `'#rrggbb'` or `null` | accepts `#rgb`, `rgb`, `#rrggbb`; rejects garbage |
| `ColorEngine.hexToRgb(hex)` | `{r,g,b}` (0-255) | |
| `ColorEngine.rgbToHex(r,g,b)` | `'#rrggbb'` | |
| `ColorEngine.rgbToHsl(r,g,b)` | `{h,s,l}` (h 0-1) | |
| `ColorEngine.hslToRgb(h,s,l)` | `{r,g,b}` | |
| `ColorEngine.hexToHsl(hex)` | `{h,s,l}` | convenience |
| `ColorEngine.hslToHex(h,s,l)` | `'#rrggbb'` | convenience |
| `ColorEngine.toAll(hex)` | `{hex,rgb,hsl,name,...}` | everything at once |
| `ColorEngine.toLab(hex)` | `{L,a,b}` | CIELAB, for delta-E |
| `ColorEngine.deltaE(a,b)` | `number` | CIE76 color difference |

### Contrast & WCAG

| Method | Returns | Notes |
| --- | --- | --- |
| `ColorEngine.luminance(hex)` | `number` (0-1) | relative luminance |
| `ColorEngine.contrastRatio(a,b)` | `number` (1-21) | WCAG 2.1 ratio |
| `ColorEngine.wcag(ratio)` | `{level,cls}` | `'AAA'` / `'AA'` / `'AA Large'` |
| `ColorEngine.readableOn(bg, light, dark)` | `hex` | picks the more readable of light/dark |
| `ColorEngine.readableOnAA(bg, min)` | `hex` | adjusts until `min` contrast (default 4.5) |
| `ColorEngine.ensureContrast(hex, bg, min)` | `hex` | shifts `hex` until it meets `min` on `bg` |

### Harmonies & roles

| Method | Returns | Notes |
| --- | --- | --- |
| `ColorEngine.harmonize(baseHex, scheme, dark)` | `string[]` | `'complementary'` `'split-complementary'` `'analogous'` `'triadic'` `'tetradic'` `'monochrome'` |
| `ColorEngine.theme({...})` | `{bg,surface,primary,accent,text}` | full theme from a seed |
| `ColorEngine.assignRoles(colors)` | `{bg,surface,primary,accent,text}` or `null` | auto role assignment |
| `ColorEngine.orderByRoles(colors)` | `string[]` | reorders a list by best-fit roles |
| `ColorEngine.apply603010(colors)` | `string[]` | applies the 60/30/10 rule |
| `ColorEngine.mix(a,b,t)` | `hex` | linear interpolation in RGB |

### Naming

| Method | Returns | Notes |
| --- | --- | --- |
| `ColorEngine.nameColor(hex)` | `string` | nearest named color |
| `ColorEngine.tailwindName(hex)` | `string` | nearest Tailwind token (e.g. `'indigo-500'`) |
| `ColorEngine.warmth(hue, sat)` | `string` | `'warm'` / `'cool'` / `'neutral'` |
| `ColorEngine.distance(a,b)` | `number` | simple RGB distance |

## `SmartEngine` — `js/smart-engine.js`

Natural-language palette suggestions.

| Export | Type | Notes |
| --- | --- | --- |
| `matchQuery(query, {excludeTags})` | `Palette[]` | maps mood + industry text to palettes |
| `analyzePalette(colors)` | `object` | describes a palette's mood, temperature, balance |
| `normalizeText(input)` | `string` | lowercase, strip punctuation |
| `stem(w)` | `string` | light stemmer |
| `osa(a,b,max)` | `number` | optimal-string-alignment similarity |
| `hueName(h)` | `string` | hue → name ('red', 'orange', ...) |

## `Database` — `js/db.js`

SQLite persistence (sql.js / WebAssembly). **All writes are consent-gated.**

| Export | Type | Notes |
| --- | --- | --- |
| `MAX_COLORS` | `64` | hard cap on colors per palette |
| `Database` | `class` | CRUD for projects/palettes/colors/labels |
| `db.close()` | `Promise<void>` | closes the SQLite handle |

## `ConsentManager` — `js/consent.js`

GDPR/CCPA-style consent.

| Export | Type | Notes |
| --- | --- | --- |
| `ConsentManager` | `class` | the consent manager |
| `Consent` | `ConsentManager` | the exported singleton (default export) |

## `ImagePaletteManager` — `js/image-palette.js`

Local image → palette extraction. **Images never leave memory.**

| Export | Type | Notes |
| --- | --- | --- |
| `quantize(pixels, count)` | `string[]` | median-cut quantization → hex colors |
| `extractFromImage(img, count)` | `string[]` | convenience: decode + quantize |
| `ImagePaletteManager` | `class` | modal UI for the image → palette flow |

## Versioning

The API follows [Semantic Versioning](https://semver.org/). Breaking changes to any export above
bump the major version and are documented in [CHANGELOG.md](CHANGELOG.md).
