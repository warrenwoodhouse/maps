# GTA VI Leonida Interactive Map

Main map: `maps/gta/vi/` · State map: `maps/gta/vi/state/`

11,248 markers on both maps, clustered when zoomed out, viewport rendered, found state saved on device. Map dimensions: main 4716×4716, state 3537×4840 (`const mapWidth` / `const mapHeight` at original image size).

## Credits and sources

- **Map data:** Open GTA 6 Map (fbritoferreira and contributors), CC BY 4.0 — https://github.com/fbritoferreira/gta6 (`locations.json` plus `places.json`), registered onto this map artwork by coastline matching (main IoU 0.899, state IoU 0.710 after the ocean audit). Changes: coordinates transformed to this artwork, categories renamed in places, theorised pins added and labelled.
- **Coverage cross-checks and factual location reporting:** MapGenie (4,071 pins, 122 categories, counted 2026-12-01), gta6map.io (6,758 category entries across 79 types), PowerPyx, IGN, GTA Wiki and Wand. Credit where due to those guides and communities for reporting where things are in Leonida.
- **Fair-use note on positions (Warren's reasoning):** a marker position is a fact about the game world. Fan maps do not own the rights to the game, to Rockstar's map, or to the factual position of a place in it. What a fan map does own is its original code and any original artwork or UI design that is not Rockstar's. This map therefore credits the sources above for factual reporting, while copying none of their original code, UI artwork, icons, descriptions or compiled datasets. Where a site's terms restrict harvesting its dataset (gta6map.io), that dataset was not harvested; counts were used only to audit coverage, and any added pins came from public factual lists anchored to places already on this map, labelled approximate where the anchor is a venue rather than the exact spot.
- **Code:** this map's own original code, built with the Leaflet library in the usual way (sticky header, search above the map, filters inside the map container, attribution inside the map, share links, offline service worker). No other map's code or UI artwork was copied.
- **Icons:** `icon-*.png` in `gta/vi`, extracted and named by category (`icon-bar.png`, `icon-burger.png` and so on). Header logo `logos-gtavi.png` belongs in `maps/plugins/header/logos/`.
- Grand Theft Auto VI, Leonida and all game names and artwork belong to Rockstar Games and Take-Two Interactive. Unofficial fan map, not endorsed by them.

## Coverage audit, 2027-01-01

Audited category by category against MapGenie and gta6map.io counts. This map holds 11,248 markers in 137 categories, against MapGenie's 4,071 pins in 122 categories and gta6map.io's 6,758 category entries, so most layers here are larger. Examples: Random events 1,219; Yellow Loot Boxes 1,154; Standout vehicles 970; Hidden packages 441; Safes 341; Easter Eggs 332 plus 5 theorised; Meteorites 327; Bus stops 307 (MapGenie 287, gta6map.io 288); Under the Bridge 202 plus Knife Flights 40, together matching gta6map.io Flight stunts 242; Collectible cards 594 across sets (both sources 480); Ammu-Nation 24 (all sources 24); Bars 143 (MapGenie 122, PowerPyx 127 named, gta6map.io 151 counting extra service points); Clothing 67; Convenience stores 73; Gas stations 58.

Layers where a source count is higher, and why no pins were invented to chase the number:

- ATMs: 192 plus 121 towable here; MapGenie 223 plus 127 towable, gta6map.io 348 combined. The remaining machines are unnamed wall units whose exact spots sit only in restricted compiled datasets, so they were not harvested or guessed.
- Gold Doubloons: 90 here plus 5 named treasure doubloons; MapGenie 99, gta6map.io 103. Loose seabed coins are unnamed, so extra pins cannot be placed honestly from public lists alone.
- Unique weapons: 119 here after adding Scrapper VF5C; gta6map.io 125, public lists 127 to 130 including Ultimate Edition and mission-only variants. Several remaining names already sit here under generic titles (Assassin Pistol, Legendary Shotgun, Comshot, Bat Batesaurio), and two Ultimate Edition variants are sold at any Ammu-Nation, so a single pin would mislead.
- Other animals: gta6map.io 30; special animals already sat here under Hunting, Easter Egg and Random event. Diva Poodle, Pretty Pig and Alien Frenchie were added under Other animal from public factual lists, anchored to their venues.
- Fast food: the 21 tracked branches were already here under Food and drink; they now sit in their own Fast food category with the burger icon.
- Gang compounds: gta6map.io lists 2 under that name; the 39 gang operations sit here as 41 Gang operation pins, so nothing is missing.
- Safehouses, hospitals, police and fire stations, marinas and landmarks count higher here than on gta6map.io because this dataset splits buildings and service points more finely. Counts differ by definition, not only by coverage.

Sea pins are mostly genuine: doubloons, treasure, underwater discoveries, fishing spots and seabed meteorites belong in the water. Remaining coastal pins sit at their source spots on piers, boats and small islands the artwork does not draw.
