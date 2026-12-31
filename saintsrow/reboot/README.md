# Saints Row Reboot Interactive Map

646 markers. Leaflet, offline, filters, search, found ticking, share links ?marker=category-number.

Positions are district-approximate from public guides and Warren reference images. Ventures except JimRob Garage are player-placed. Threats appear after ventures are built.

Map image is Warren's clean 2724x1527 Santo Ileso base map centred on a 3464x1727 canvas. Vallejo and Sunshine Springs are the actual Wand map pieces offset in the darker unbuilt corners outside the base map, west and east. No drawn DLC lines, no outlines, no dots. 646 markers. Wand category check added Main Missions, Wanted, Armored Trucks, Locations and Helicopters..
- Sunshine Springs offset in the bottom-right dark corner beyond Rojas Desert South. Vallejo offset in the bottom-left dark corner beyond Badlands South. DLC-area markers placed on the pieced towns. Corner roads link as on the Wand map: Vallejo east road meets the Badlands South bottom road, Rojas Desert South road continues across the river into Sunshine Springs west road.

DLC filter links: ?dlc=asongoficeanddust (A Song of Ice and Dust DLC, Vallejo), ?dlc=event (Halloween Event DLC, Doc Ketchum Murder Circus), ?dlc=theheistandthehazardous (The Heist & The Hazardous DLC, Sunshine Springs).
- Marker audit: every pin checked against the map image; pins in water or featureless out-of-bounds dark moved to nearest safe land (water/out-of-bounds fix, cache v15).


Districts overlay: `districts.png` sits beside `index.html` with the marker icons. The map page loads it as a toggleable overlay aligned to the base Santo Ileso map. Marker positions for base-game collectibles, discoveries, threats, stores, side hustles were extracted from Warren overlay maps.

Demon Slayer: six Halloween event markers added. Five ghost events plus Quinn. Districts from Saints Row Wiki event references. Hexy Halloween is a cosmetic pack with no map locations.

Icons: every filter category uses `icon-<categoryslug>.png` in this folder. Example: Demon Slayer uses `icon-demonslayer.png`. Easter Eggs uses `icon-eastereggs.png`.
