# GTA VI Leonida Interactive Map

Main map: `maps/gta/vi/` · State map: `maps/gta/vi/state/`

11,222 markers on both maps, clustered when zoomed out, viewport rendered, found state saved on device. Map dimensions: main 4716×4716, state 3537×4840 (`const mapWidth` / `const mapHeight` at original image size).

## Credits and sources

- **Map data:** Open GTA 6 Map (fbritoferreira and contributors), CC BY 4.0 — https://github.com/fbritoferreira/gta6 (`locations.json` plus `places.json`), registered onto this map artwork by coastline matching (main IoU 0.899, state IoU 0.710 after the ocean audit). Changes: coordinates transformed to this artwork, categories renamed in places, theorised pins added and labelled.
- **Added ATM, towable ATM, numbered doubloon and paired electric charger bay positions (2027-01-01):** GTA Wiki, *Map:GTA VI Places of Interest* (revision 2102403, CC BY-SA, https://www.fandom.com/licensing), via the combined CC BY-SA list published by GTA 6 Map / Leonida Map (https://leonidamapgta.com/gta-6-map-locations), which also credits the Open GTA 6 Map (CC BY 4.0) and GTAVIMap by jeanropke (data reuse allowed by its author). Changes: positions transformed onto this map artwork by a fitted registration (median residual about 0.06 map units on matched named places), categories renamed to this map's filters, guide text written for this map. No code, icons, descriptions or map imagery from those sources was copied. Share-alike note: the added position list is offered under CC BY-SA on the same terms.
- **Coverage cross-checks and factual location reporting:** MapGenie (4,071 pins, 122 categories, counted 2026-12-01), gta6map.io (6,758 category entries across 79 types), PowerPyx, IGN, GTA Wiki and Wand. Credit where due to those guides and communities for reporting where things are in Leonida.
- **Fair-use note on positions (Warren's reasoning):** a marker position is a fact about the game world. Fan maps do not own the rights to the game, to Rockstar's map, or to the factual position of a place in it. What a fan map does own is its original code and any original artwork or UI design that is not Rockstar's. This map therefore credits the sources above for factual reporting, while copying none of their original code, UI artwork, icons, descriptions or compiled datasets. Where a site's terms restrict harvesting its dataset (gta6map.io), that dataset was not harvested; counts were used only to audit coverage, and any added pins came from public factual lists anchored to places already on this map, labelled approximate where the anchor is a venue rather than the exact spot.
- **Code:** this map's own original code, built with the Leaflet library in the usual way (sticky header, search above the map, filters inside the map container, attribution inside the map, share links, offline service worker). No other map's code or UI artwork was copied.
- **Icons:** `icon-*.png` in `gta/vi`, extracted and named by category (`icon-bar.png`, `icon-burger.png` and so on). Header logo `logos-gtavi.png` belongs in `maps/plugins/header/logos/`.
- Grand Theft Auto VI, Leonida and all game names and artwork belong to Rockstar Games and Take-Two Interactive. Unofficial fan map, not endorsed by them.

## Coverage audit, 2027-01-01

Audited category by category against MapGenie and gta6map.io counts. This map holds 11,222 markers in 136 categories, against MapGenie's 4,071 pins in 122 categories and gta6map.io's 6,758 category entries, so most layers here are larger. Examples: Random events 1,219; Yellow Loot Boxes 1,154; Standout vehicles 970; Hidden packages 441; Safes 341; Easter Eggs 329 plus 5 theorised; Meteorites 327; Bus stops 307 (MapGenie 287, gta6map.io 288); Under the Bridge 202 plus Knife Flights 40, together matching gta6map.io Flight stunts 242; Collectible cards 594 across sets (both sources 480); Ammu-Nation 24 (all sources 24); Bars 143 (MapGenie 122, PowerPyx 127 named, gta6map.io 151 counting extra service points); Clothing 67; Convenience stores 73; Gas stations 58. Electric charger bays 126 after the paired-bay check below. Fences 14 after the duplicate audit below.

Layers where a source count is higher, and why no pins were invented to chase the number:

- ATMs: 232 plus 127 towable here after adding 40 standard and 6 towable machines from the CC BY-SA GTA Wiki list above (231 standard and 127 towable there; one earlier machine, atm-092, is kept because it sits about 1 map unit from the nearest listed machine and may be a separate wall unit). MapGenie counted 223 plus 127 towable and gta6map.io 348 combined, so counts still differ by definition and by which indoor machines each list includes.
- Gold Doubloons: 112 in the Doubloon filter after adding 22 numbered loose coins from the CC BY-SA GTA Wiki list, which numbers 99 loose coins; the filter also holds wreck and open-dataset coins, and 5 named treasure doubloons sit under Treasure, so the filter count is not the 99 loose-coin counter. MapGenie counted 99 and gta6map.io 103.
- Unique weapons: 119 in the Unique Weapon filter, with more named variants under Weapon pickup. Every name on the public 130-variant list was checked on 2027-01-01 and is already pinned here under its own or a generic title (Assassin Pistol, Legendary Shotgun, Hobo Shotgun, Bat Batesaurio), except Caminos Signature K17 and Duval Signature ES9, which are sold at any Ammu-Nation so a single pin would mislead. The CC BY-SA list counts 154 unique weapon variant pins because it splits some weapons by class and repeats mission variants; its 17 pins with no near match here are names already pinned at slightly different spots, so none was duplicated. Largest position disagreement: Double Cross Vatra, where that list sits about 22 map units west of this map pin under the Cocaine Yacht.
- Other animals: gta6map.io 30; special animals already sat here under Hunting, Easter Egg and Random event. Diva Poodle, Pretty Pig and Alien Frenchie were added under Other animal from public factual lists, anchored to their venues.
- Fast food: the 21 tracked branches were already here under Food and drink; they now sit in their own Fast food category with the burger icon.
- Gang compounds: gta6map.io lists 2 under that name; the 39 gang operations sit here as 41 Gang operation pins, so nothing is missing.
- Safehouses, hospitals, police and fire stations, marinas and landmarks count higher here than on gta6map.io because this dataset splits buildings and service points more finely. Counts differ by definition, not only by coverage.

Sea pins are mostly genuine: doubloons, treasure, underwater discoveries, fishing spots and seabed meteorites belong in the water. Remaining coastal pins sit at their source spots on piers, boats and small islands the artwork does not draw.

## Duplicate audit, 2027-01-01

93 clear duplicates were removed (same place and same or generic title, mostly generic Building/Shop/Transport/Civic/Restaurant pins duplicating a specific pin, plus three duplicate safehouses and the eight generic Fence pins that duplicated pawn shops, leaving Fences at 14). Cafe Takeout was merged into Café and takeout. Nearby distinct objects were kept: arcade cabinets, race courses at one venue, paired ATMs and chargers, clustered loot, prison blocks, and places that sit in two established game filters. Marker total is now 11,223 in 136 categories on both maps.


## Zoomed reference audit (2027-01-01)

Checked zoomed-in public descriptions and category counts from MapGenie, PowerPyx, IGN, GTA Wiki, Wand and gta6map.io; no restricted dataset was harvested. Corrections: 28 theorised pins re-registered between main and state maps; Phil's Ammu-Nation corrected to Expanded inventory in Southside near Hamlet; duplicate King Gator Golf pin in Vice City removed (mini-golf pin remains in Buckskin Swamp); duplicate Vault Radio poster pins removed (one poster remains, five playlist posters total); phone stores split from the 15 Electronics stores; nine named Gyms split from 16 Workout equipment spots; rooftop golf club moved from Golf to Leisure (two full courses plus three mini-golf courses); generic Vehicle spawn pins split from Standout vehicle pins. Category definitions still differ between sources for bars, cafés, street food, bus stops, meteorites, safes and similar infrastructure layers, so those counts are not claimed as exact in-game totals.

Local audit follow-up (cache v12): fixed undefined region labels that halted both pages before markers rendered; theorised pins anchored to the better-supported side of each map, with Jason's house, Mud Club and Leonida State Prison pins anchored to their named places; region and category-name variants corrected.

## Regions, towns and districts (2027-01-01)

Dynamic region labels sit over both maps and change with zoom: the five counties (Lummox County, Leonard County, Kelly County, Vice-Dale County, Mariana County) at wider zoom, regions and towns (Vice City, Vice Beach, Leonida Keys, Grassrivers, Port Gellhorn, Ambrosia, Mount Kalaga National Park, Hamlet, Key Lento, Watson Bay, Capri, Waning Sands, Belville, Grayson, Bonanza, Moreau, Millport, Frogswater, Emerald Springs, Buckskin Swamp, Pelican Valley, Southwind, Lake Leonida) next, Vice City districts (Downtown, Little Cuba, Stockyard, Southside, Tequesta, Rockridge, Crosstown, Bayside, La Perle, Balsero, Salton, Decor District, Leaf Links, Peacock Bay, Port Vice City, Starfish Island, Rialto Islands, Catalan Key, Gloriana Key, Ocean Beach, Washington Beach, Tequesta Retreat) closer in. Region names follow MapGenie public naming, cross-checked against PowerPyx, IGN, GTA Wiki public lists. Selecting a label, or the grouped Regions menu inside Filters, filters markers and writes a share slug into the address: `?region=vicedalecounty`, `?region=vicecity`, `?region=downtown`, `?region=leonidakeys` style, lower case with spaces removed. Older spaced values still resolve through the same slug rule.

Every marker now carries `county`, `area` plus `district` fields in `markers.json`, matched in the embedded data on both pages. District is set only where the marker record names that district. Town grouping uses the named place in the record first, nearest named town next, broad county geography last. County counts: Vice-Dale County 5,298; Mariana County 2,212; Kelly County 2,117; Leonard County 531; Lummox County 1,062. The map artwork prints county names without border lines, so no border lines were invented here. Boundary towns follow the public references used for this pass: Ambrosia grouped with Kelly County, Hamlet grouped with Vice-Dale County. Pins near a county edge therefore carry an approximate grouping, stated plainly rather than dressed as a surveyed border. Cache v18 with five-level pink label hierarchy: counties original Vice-Dale pink `#ff2e88`; regions much brighter magenta `#d81b74`; towns `#761044`; cities `#5c0a38`; districts darkest `#420625`. Classification: 5 counties, 7 regions, 3 cities, 13 towns, 22 districts. Grouped menu follows Counties, Regions, Cities, Towns, Districts. `?region=` slugs unchanged.

## Changelog

Future updates: add a dated entry here with every push, naming the change, marker count where it changes, cache version where it changes, plus commit short hashes. Split pushes for one update share one entry listing every commit.

### 2027-01-02

- Popup disappearing fix, cache v24. Warren reported a marker popup vanishing as soon as the marker was clicked, then returning on a second click. Cause: Leaflet auto-pans the map to fit the opened popup, that pan fired the debounced move re-render from the v23 loading fix, and rebuilding the marker layer removed the marker holding the open popup. Fix on both maps: a move or zoom re-render queued while a popup is open is now deferred until the popup closes, then runs once, so the popup stays put and the viewport still refreshes afterwards. Markers unchanged at 11,222. Search selection also fixed in the same cache: choosing a search result now scrolls the map frame into view, zooms to the selected marker at zoom 2.5, highlights it with a pink glow above neighbouring pins, and opens its popup once the flight settles. Commits `7d2524f`, `038caab`, `7d1d961`.

### 2027-01-01

- Loading performance fix, cache v23. Warren reported the map struggling to load. Diagnosis: both pages created all 11,222 markers as individual map objects at once (the clustered, viewport-rendered behaviour the page text promised was missing from the code), the service worker precached the 3.3 MB `markers.json` on top of the same markers embedded in the 3.3 MB page, old caches were never cleared, and `map-clean.webp` is not live yet so the map image falls back to the 6.6 MB main PNG (8.4 MB state PNG) after a 404. Fix: markers now cluster into counted bubbles when more than 700 are in view (about 13 to 124 objects at wide zoom instead of 11,222), only the padded viewport renders, re-rendering is debounced on move and zoom, popups build lazily, icons are shared objects, the search suggestion list holds categories and areas instead of 11,222 title options, found ticking updates one pin instead of rebuilding the layer, and service worker registration waits until after page load. Service workers at v23 precache only the page shell plus live icons including `icon-evcharger.png` (uploaded by Warren, verified in the repository at 40,676 bytes; GitHub Pages was still catching up at push time, and each precache entry now fails soft so install cannot break on a lagging file), clear their own old caches, serve navigations network-first, and runtime-cache successful same-origin files such as the map image and icons. `markers.json` is no longer precached because the pages carry the markers embedded. Markers unchanged at 11,222. Still needed for the full speed-up: Warren uploading `map-clean.webp` into `gta/vi/` plus `state/map-clean.webp` into `gta/vi/state/` (1.1 MB and 1.9 MB against the 6.6 MB and 8.4 MB PNG fallbacks), in the webp ZIP supplied with this update. Commits `ae98e57`, `35601bd`, `3229e24`. `icon-evcharger.png` verified live on GitHub Pages at 40,676 bytes after Warren's upload (commit `6cd51ac`).
- EV charger icon extracted plus wired, cache v22. Warren supplied the charger glyph; extracted exactly with transparent background, including the enclosed shape between charger plus battery cleared to transparent. Saved as `icon-evcharger.png` (280x246, transparent corners) and wired to the EV charger category (126 markers) on both maps, replacing the cherries placeholder, shown 39x34 so the wide glyph is not stretched. Binary icon still needs Warren uploading into `gta/vi/` in the maps repository; until then EV charger pins reference a file not yet live, same as other awaiting icons. Markers unchanged at 11,222. Commits `82c399e`, `4c4d494`, `fdeecfb`.
- Electric charger bays completed, cache v21. Checked every charger against the CC BY-SA GTA Wiki list (126 bays), gta6map.io (126) and in-game index reports (124 pins). All 124 pins here matched; two paired bays were missing beside existing chargers, one by Fleeca Field and one at Vice City International Airport, restored as ev-charger-030 plus ev-charger-052. Electric charger bays now 126. Markers 11,220 to 11,222.
- Icon home duplicate removed, cache v20. `icon-home.png` in the icons ZIP was the same house glyph already live as `icon-safehouse.png`, in a different colour scheme; Warren confirmed the live folder version is correct. Hotel markers (29) now use live `icon-safehouse.png` directly, joining Safehouse markers (6). Extract removed from the upload set and renamed `icon-safehouse.png` reference-only, so the live file is not overwritten. Icons ZIP v4 holds 75 files. Markers unchanged at 11,220.
- Icon alias sweep, cache v19. All 80 extracted icons compared against the 10 live repo icons. True duplicates removed from the upload set: `icon-burger.png` equals live `icon-fastfood.png`, `icon-gun-store.png` equals live `icon-ammunation.png`, `icon-van.png` equals live `icon-streetvendor.png`. `icon-convenience-store.png` equals live `icon-store.png`, so Convenience store markers now use `icon-store.png` directly. Icons ZIP v3 holds 77 files. Markers unchanged at 11,220.
- Icon naming correction, no cache change. `icon-van.png` in the icons ZIP was the same food-cart glyph already live as `icon-streetvendor.png` (same shape, different bytes: live white 96x96, extract beige 64x63). Street food wiring already used `icon-streetvendor.png` and neither map referenced `icon-van.png`, so the stray was removed from the upload set (icons ZIP v3) and the live file left untouched. Markers unchanged at 11,220.
- Five-level label hierarchy, cache v18. District darkest `#420625`; city slightly brighter `#5c0a38`; town slightly brighter than city `#761044`; region much brighter than town `#d81b74`; county original Vice-Dale pink `#ff2e88`. Existing 50 labels classified 5 counties, 7 regions, 3 cities, 13 towns, 22 districts. Menu grouped Counties, Regions, Cities, Towns, Districts. `?region=` slugs unchanged. Markers unchanged at 11,220. Commits `d313c99`, `6fb6f98`, `99dd819`.
- Darker smaller-area pink, cache v17. Counties keep bright Vice-Dale pink `#ff2e88`; regions and towns use darker magenta `#8a0d4f`; districts use darkest magenta `#420625`, matching Warren's screenshots: bright county over darker smaller areas, Vice City slightly brighter than the districts, every district the same darkest magenta. Markers unchanged at 11,220. Commits `efefeb1`, `6832f8c`, `832c08c`.
- Much darker district pink, cache v16. Counties keep Vice-Dale pink `#ff2e88`, regions and towns intermediate `#b31262`, districts much darker pink `#5c0a38`. Markers unchanged at 11,220. Commits `4532349`, `80fa19f`, `6fff9d4`.
- Pink region labels plus prepared highlight fix, cache v15. Counties use Vice-Dale pink `#ff2e88`, regions and towns intermediate `#d81b74`, districts slightly darker pink `#9d145e`. Selected label keeps a white plus dark-pink outline. The v14 search-jump highlight clearing fix, prepared earlier with its push approval timed out, is included here. Markers unchanged at 11,220. Commits `78d8f5d`, `14f6b1c`, `cef51d7`.
- Region, town plus district overlays, cache v13. Fifty dynamic labels, grouped Regions menu, `?region=` lower-case slug filter such as `?region=vicedalecounty`. Every marker gained county, area plus district fields. Markers 11,220. Commits `d5d6d11`, `7762a57`, `df1a641`.
- Region label halt fix, cache v12. Undefined region labels had halted both pages before markers, filters, search plus service worker ran. Theorised pins anchored consistently between maps. Markers 11,220. Commits `a1822bf`, `fc65369`, `643032d`.
- Zoomed reference audit, cache v11. Corrections from zoomed-in MapGenie, PowerPyx, IGN, GTA Wiki, Wand plus gta6map.io public descriptions, no restricted dataset harvested. Duplicate King Gator golf plus Vault playlist pins removed, categories split where definitions were muddled. Markers 11,223 to 11,220. Commits `f2b9cd5`, `de87565`, `cd5d73f`.
- Duplicate audit, cache v10. Ninety-three clear duplicates removed, nearby distinct objects kept. Markers 11,316 to 11,223, categories 136. Commits `604437f`, `ad0cab8`, `c1253e3`.
- Missing ATM plus doubloon positions from open public factual sources, cache v9. Forty ATMs, six towable ATMs plus twenty-two numbered doubloons added with CC BY-SA credit. Unique weapon names checked, none duplicated. Markers 11,248 to 11,316. Commits `1500f76`, `907ed25`, `6dd0d55`.
- Live category icons wired, cache v8. Ten live `icon-*.png` files in `gta/vi` put into use on both maps, offline cache list trimmed to live files. One hundred twenty-eight categories still await icon files. Markers 11,248. Commits `f822d16`, `ae6ed64`, `618640f`, `0287145`, `fcd46f2`.
- Coverage audit plus README credits, cache v7. Fast food category created from tracked branches, Scrapper VF5C unique weapon plus three named other animals added from public factual lists. Credits, fair-use reasoning plus source limits written into this README. Markers 11,244 to 11,248. Commits `77d5f50`, `767b140`, `ffedf49`, `c41fee7`.
- Ocean plus sea-pin audit, cache v6. Registration drift corrected, coastline matching improved, genuine water pins kept in water, visitor wording added. Markers 11,244. Commits `100980f`, `dabafe7`, `e79a601`, `6cd9dca`.
- README moved to `gta/vi/readme/README.md`, old `gta/vi/README.txt` removed. Commits `8f87e72`, `4dbd3ea`.
- Thousands of markers, cache v3. Open GTA 6 Map CC BY 4.0 dataset registered onto both artworks, clustered pins, viewport rendering, theorised pins labelled. Markers 297 to 11,244 across 137 categories. Commits `899e355`, `1240ef3`, `85ef8d2`, `04688ac`, `80558f0`, `ecab337`.
- Main plus state maps improved to 297 markers each before the thousands pass. Commit `e8b1bc4`.

### 2026-12-29

- HQ WebP map image with PNG fallback plus PiNgStR preload. Commit `81dadd3`.
- Marker share links in `?marker=category-number` form. Commit `5e003a3`.
- Map files uploaded by Warren. Commits `39c096e`, `972f8f2`.

### 2026-12-28

- GTA VI Leonida interactive maps added, main plus state. Commit `8bf5454`.
- Theorised trophy, collectible, prologue plus Easter Egg markers added, labelled theorised. Commit `09f3291`.
- Road name markers added. Commit `28ce4eb`.
- Logo sizing updated. Commit `48135f5`.

### 2026-12-15

- Markers kept inside visible map area. Commits `1bab4e1`, merge `bd61195`.
- Found marker tracking added. Commit `706e05e`.

### 2026-12-14

- Offline plugin assets added to map folders. Commit `1852bee`.

### 2026-11-22

- Store tracking removed from map functionality. Commit `dedfb0a`.
- Map position plus dimensions fixed. Commit `95002c9`.
- Page updated, files uploaded, superseded icon files deleted, Ammu-Nation icons plus locations updated, store filter plus URL parameters improved. Commits `1a489bd`, `91eca37`, `33274dd`, `5a9d110`, `4d10fab`, `06bc5af`, `e2e8332`, `528e3a9`, `a1d2231`.

### 2026-11-20

- GTA VI interactive map created, map dimensions plus store coordinates updated, page updated. Commits `58773fd`, `3971289`, `534592a`, `b810a9f`, `9035f77`.
