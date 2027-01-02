# Saints Row: The Third Interactive Map

Steelport Leaflet map by Warren Woodhouse. 524 markers plus green GPS shortcut route polygons (263 shortcuts in the game statistics).

## Features
- Filter menu inside the map, search box with result tally matching the marker total, found ticking saved on device, share marker links (`?marker=`), embed mode (`?embed=1`, logo above search, search and map frame only).
- DLC filters: `?dlc=genkibowlvii`, `?dlc=gangstasinspace`, `?dlc=thetroublewithclones`. DLC markers stay in their base categories too.
- District overlays for Stanfield, Downtown, New Colvin, Carver Island and South East, toggleable in Filters.
- Green GPS shortcut route polygons toggleable in Filters, placed at their exact relative positions from a Steelport shortcut map screenshot on the same 2000x1571 artwork. Each green route counts as two shortcuts in the game statistics; numbered blocks on the screenshot hold the remaining alley shortcuts, totalling 263.
- Parks, police stations, fire stations, hospitals and gas stations included. Beta and unmarked locations included from Warren's locations guide.

## Coverage audit
Activities 56, Stores 34, Properties 30, Cribs 10, Gang Operations 32, Collectibles 80, Stunt Jumps 63, Barnstorming 50, Vehicle Theft 30, Assassination 36, plus landmarks, bridges, tunnels, stations, Easter Eggs, beta/unmarked and DLC. MapGenie has no Saints Row: The Third map, so it was not a source. Wand lists 456 locations; Wand was used only as a category and count reference. No compiled coordinates, descriptions or artwork were copied from Wand or any other map.

## Credits and sources
Marker positions are facts about the game world, placed neighbourhood-approximate from public guides: Warren Woodhouse locations guide, Saints Row Wiki, Prima, GameFAQs, Steam guides and TrueAchievements. Fan maps own only their original code and original UI artwork. This map uses Warren's own original code built using Leaflet, with Warren's existing icon files in this folder. Saints Row and Steelport are trademarks of their respective owners. This is an unofficial fan map.

## Changelog
- 2027-01-02: Built Steelport map with 524 markers, 263 shortcut paths, district overlays, DLC filters, embed mode and search tally. Cache saintsrowthethird-v1.

- 2027-01-02: Screenshot-relative position pass. Collectibles (80), gang operations (30 of 32), stunt jumps (63) and barnstorming (50) moved to relative pin, dot and numbered circle positions from zoomed Steelport map screenshots registered onto the artwork (collectibles registration IoU 0.964). Green GPS shortcut polygons extracted at exact relative coordinates from a same-size shortcut screenshot, replacing the earlier approximate paths. Cache saintsrowthethird-v2.
- 2027-01-02: Green store, blue activity and yellow crib alignment. 33 of 34 stores, 36 blue activity markers, all 10 cribs and all 30 orange purchasable properties moved to relative icon positions from Warren's zoomed full Steelport screenshot (green stores, blue activities, yellow cribs), registered onto the artwork at the land bounding box scale. One clothing store icon was not separately visible in that screenshot and stays neighbourhood-approximate. Cache saintsrowthethird-v3.
