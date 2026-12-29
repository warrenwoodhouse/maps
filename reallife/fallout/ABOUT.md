# Fallout Real Life Map fix

## What was wrong

The old page used 50 pixel square icons. The icon anchor sat at 22, 94. That anchor lies outside a 50 pixel icon. Markers therefore sat offset from their true points. No clustering handled dense areas. Huge overlapping squares covered the map at low zoom.

## What changed

- All markers imported from both Google My Maps exports.
- Map 1 supplied 447 point markers.
- Map 2 supplied 274 point markers.
- Total imported: 721 markers.
- Eighteen exact name plus coordinate duplicates were kept. Each duplicate came from a distinct layer. Nothing was silently dropped.
- Icons are now inline 28 pixel round category icons. No external icon file can break them.
- Marker clustering handles dense areas.
- Jump to Location lists every imported marker. Area 51 (Fallout 2) is preselected in the list.
- Popups show name, game, type, source map, description.
- Credits name Warren Woodhouse, Google My Maps, OpenStreetMap contributors, Leaflet.

## Files

- `index.html` — fixed self-contained page. Marker data sits inside the page.
- `markers.json` — imported marker data for reuse.
- `source/map1.kml` — Google My Maps export for map 1.
- `source/map2.kml` — Google My Maps export for map 2.
- `source/current-index.html` — copy of the old live page used for diagnosis.

## Upload steps

1. Open the `maps` repository on GitHub.
2. Open folder `reallife/fallout`.
3. Replace `index.html` with the `index.html` from this ZIP.
4. Keep existing icon PNG files in place. The fixed page does not need them. Keeping them harms nothing.
5. Commit the change.
6. Wait for GitHub Pages to publish.
7. Visit https://warrenwoodhouse.github.io/maps/reallife/fallout/ with a hard refresh.

## Honest labels

- JavaScript syntax passed a local check.
- Marker count passed a local check: 721.
- No headless browser was available in the build environment. Live rendering still needs a check after upload.
- KML icon links pointed to a blank Google stock pin. Category icons replace that blank pin.

## Vaults board update

- Added 116 Vaults board markers from the Vault-Tec board image supplied by Warren Woodhouse.
- Added a Fallout Season One filter. Share link: `?filter=falloutseasonone`.
- Added a Vaults board filter. Share link: `?filter=vaultsboard`.
- Board coordinates are estimates from dot positions. Board Vault numbers are unknown unless a possible location match is named in the popup.
