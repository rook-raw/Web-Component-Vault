# Naming conventions

## Files

Pattern: `[descriptive-name]-v[version].[ext]`

Examples:
- `hamburger-menu-v1.html`
- `service-card-v2.html`
- `gallery-lightbox-v1.html`
- `magical.css`
- `rb-loader.js`

Bunny CDN components use the folder name as the `rbLoad` identifier.
Example: folder `gummy-nav/` → `window.rbLoad` includes `'gummy-nav'`

## Component file header

Every component file must include this header:

```html
<!--
  Name:         [Component name]
  Type:         [Section / Modal / Card / Interactive / Form / Button / Embed / Global]
  Tags:         [comma-separated tags]
  Dependencies: [None / list any external deps]
  Bunny CDN:    [Yes / No]
  Version:      [1.0]
  Created:      [YYYY-MM-DD]
  Last tested:  [YYYY-MM-DD]
  Notes:        [Brief description]
-->
```

## Folders

- **Top level:** Roman numerals — `I-`, `II-`, `III-`...
- **Second level:** Numbers — `1-`, `2-`, `3-`...
- **Third level:** Uppercase letters — `A-`, `B-`, `C-`...

All folder names use hyphens instead of dots and spaces (e.g., `I-Live-On-Bunny`, `2-rb-nav`, `A-hamburger-menu`).
