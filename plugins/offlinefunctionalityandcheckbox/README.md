# offlinefunctionalityandcheckbox
Offline Functionality and Checkboxes for Leaflet Plugin

Plugin by [Warren Woodhouse](https://warrenwoodhouse.github.io/).

# Installation Instructions
## Install
Add this code to the top of the map page, just after the tag `<body>`.

```
<body>
<script src="https://warrenwoodhouse.github.io/maps/plugins/offlinefunctionalityandcheckbox/plugin.js"></script>
<script src="serviceworker.js"></script>
```

A copy of the Service Worker file needs to be added to each map folder for this to work.

## Add this to the popup-text div class call
This code, shown below, goes after the `</div>` during the `<div class="popup-text">` call.

```
${window.MapFeatures.locationFoundControl(loc.id)}
```

Like this!
```
<div class="popup-text">
<strong>${loc.name}</strong>
<strong>ID: ${loc.id}</strong>
<strong>Description: ${loc.description}</strong>
</div>
$ {window.MapFeatures.locationFoundControl(loc.id)}
```

After creating the Leaflet marker for that location, register it with the plugin:

```
const marker = L.marker([loc.y, loc.x]).bindPopup(popupContent);
window.MapFeatures.registerLocationMarker(loc.id, marker);
```

That code above goes before the `<button class="share-btn" onclick="copyShareableUrl('${loc.id}')>📋 Copy Share Link</button>` code.

# Issues
[CLICK HERE](https://github.com/arrenwoodhouse/forums/issues/new?title=Offline%20Functionality%20and%20Checkboxes%20for%20Leaflet%20Plugin&label=plugins,bug,maps) to report an issue.

# Copyright
&copy;2026 [Warren Woodhouse](https://warrenwoodhouse.github.io/).
