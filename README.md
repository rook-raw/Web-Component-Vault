# Web-Component-Vault

Web component vault for Rook Barber Photography. Pixieset website components, Bunny CDN-served global elements, and styling family assets.

## Folder structure

| # | Folder | Purpose | Deployment |
|---|---|---|---|
| I | Live-On-Bunny/ | Files served via Bunny CDN | Auto-deployed via GitHub Actions on push to main |
| II | global/ | Site-wide code (nav, header, footer) | Reference — HTML pasted into Pixieset |
| III | pages/ | Full page templates | Reference — HTML pasted into Pixieset |
| IV | components/ | Reusable UI pieces (modals, cards, forms) | Reference — HTML pasted into Pixieset |
| V | sections/ | Full-width page blocks | Reference — HTML pasted into Pixieset |
| VI | embeds/ | Third-party integrations | Reference — HTML pasted into Pixieset |
| VII | _shared/ | Brand tokens, utilities | Reference — shared CSS variables |

## Deployment flow

1. Each Pixieset page has an **order ticket** embed block:
   ```html
   <script>
     window.rbStyle = 'magical';
     window.rbLoad = ['gummy-nav', 'exec-builder-btn', 'inquiry-float'];
   </script>
   ```

2. `rb-loader.js` runs from Pixieset's global footer (via Bunny CDN), reads the ticket, and injects the requested styling family + components.

3. Pushing changes to `I. Live-On-Bunny/` auto-deploys to Bunny CDN and purges the cache.

## Component catalog

The component catalog lives in Notion (Vault Inventory database), not in this repo. This repo is the code archive; Notion is the operational truth.

## Numbering system

- **Top level:** Roman numerals (I, II, III...)
- **Second level:** Numbers (1, 2, 3...)
- **Third level:** Uppercase letters (A, B, C...)

See NAMING.md for file naming conventions.
