# Saints Row Reboot Interactive Map

701 markers. Leaflet, offline, filters, search, found ticking, share links ?marker=category-number.

Positions are district-approximate from public guides and Warren reference images. Ventures except JimRob Garage are player-placed. Threats appear after ventures are built.

Map image is Warren's clean 2724x1527 Santo Ileso base map centred on a 3464x1727 canvas. Vallejo and Sunshine Springs are the actual Wand map pieces offset in the darker unbuilt corners outside the base map, west and east. No drawn DLC lines, no outlines, no dots. Wand category check added Main Missions, Wanted, Armored Trucks, Locations and Helicopters..
- Sunshine Springs offset in the bottom-right dark corner beyond Rojas Desert South. Vallejo offset in the bottom-left dark corner beyond Badlands South. DLC-area markers placed on the pieced towns. Corner roads link as on the Wand map: Vallejo east road meets the Badlands South bottom road, Rojas Desert South road continues across the river into Sunshine Springs west road.

DLC filter links: ?dlc=asongoficeanddust (A Song of Ice and Dust DLC, Vallejo), ?dlc=event (Halloween Event DLC, Doc Ketchum Murder Circus), ?dlc=theheistandthehazardous (The Heist & The Hazardous DLC, Sunshine Springs).
- Marker audit: every pin checked against the map image; pins in water or featureless out-of-bounds dark moved to nearest safe land (water/out-of-bounds fix, cache v15).


Districts overlay: `districts.png` sits beside `index.html` with the marker icons. The map page loads it as a toggleable overlay aligned to the base Santo Ileso map. Marker positions for base-game collectibles, discoveries, threats, stores, side hustles were extracted from Warren overlay maps.

Demon Slayer: six Halloween event markers added. Five ghost events plus Quinn. Districts from Saints Row Wiki event references. Hexy Halloween is a cosmetic pack with no map locations.

Icons: extracted overlay icons now drive the final map. Collectibles use the magnifying glass. Threats use the knuckle duster. Photo Hunts use the camera. Weather Stations use the weather vane. Dumpster Diving uses the dumpster. Hidden History uses the open chest. Fast Travel uses the sign. Shooting Galleries use the target. Rooftop Access uses the arrow. Lost Wheels use the car. Armored Trucks use the car. Helicopters use the helicopter cargo icon.

Stores split by type. Friendly Fire uses the weapon icon. Needle shops use the tattoo icon. Dance, arcade, art, studio shops use the theatre masks. Other stores use the clothing shirt.

Side Hustles split by type. @Tcha uses the phone star. Pony Express uses the car. Riding Shotgun uses the sniper. Choplifting uses the helicopter cargo icon. Wingsuit Saboteur uses the shark.

Drug Pallet Pickups render as grouped cluster icons using `icon-drugpalletpickups-x3.png` plus `icon-drugpalletpickups-x4.png`. Each cluster popup lists every pickup in that cluster with its own found tick box plus share link. Search still finds individual pickups. Progress still counts all 125 pickups.

Uniform pins remain for Main Missions, Easter Eggs, Ventures, DLC, Wanted, Locations, Demon Slayer. All icon files sit in this folder beside `index.html`.

Map canvas: native 1065 x 596 brightened Santo Ileso image. Marker coordinates use that width and height.

Historical: ten markers from the Museum of Santo Ileso Fort Cullen map, filter link ?filters=historical (also ?filter=historical). Fort Cullen compound buildings pin their modern footprints where present. Barracks tents, horseramp, El Mercado de la Diligencias plus the stagecoach station are labelled vanished or approximate in their popups. La Iglesia de la Anunciación pins the Saints HQ church footprint in Old Town Shoreline.

Trails filter: ?filters=trails (8 trailhead and trail sign markers). Historical filter: ?filters=historical.

Overlay check 2026-12-31: Warren discoveries, collectibles, side hustles, threats, stores overlays registered to the native 1065 x 596 map. Singing Bush, Smelterville West Pony Express, Wearhard Industrial Clothing moved to clear overlay anchors. Historical, Trails, Rojas Desert South corrections preserved. Cache v28.

Wingsuit Challenge filter: `?filters=wingsuitchallenge` (5 Kaijuice Wingsuit Event markers, district-approximate).

Bus Stop filter: `?filters=busstop` (19 bus stop markers, icon `icon-busstop.png`, marker IDs `busstop-1` to `busstop-19`).
Saints: The Church marker saints-1 in Old Town Shoreline, filter link ?filters=saints. Pin sits on the TOWN word of the Old Town Shoreline district overlay label. Map marker icon is `icon-saints-church.png` (Warren church image, background removed, no redesign). Purple `icon-saints.png` is the Saints category filter icon only, like the DLC icons.


Halloween DLC filter: `?dlc=halloween` (6 Demon Slayer markers, also in `?dlc=event`). Legacy `?dlc=hexyhalloween` links still work as an alias. Filter icon file remains `icon-dlc-hexyhalloween.png`. Cache v60, 2027-01-02.
