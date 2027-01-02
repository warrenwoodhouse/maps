Embed Code for showcasing my maps on blogs and websites. You’ll also find embed codes for Tumblr, WordPress, Squarespace, Wix, Medium, GitBook and more.

# Code
This is just the basic code and includes the entire map.

## HTML
```
<p>&nbsp;Map by Warren Woodhouse</p><p><iframe src="https://warrenwoodhouse.github.io/maps/template/?embed=1" loading="lazy" style="border:0" scrolling="yes" width="100%" height="700" allowfullscreen></iframe></p><p><a href="https://warrenwoodhouse.github.io/maps/template">CLICK HERE</a> to check out the map on my GitHub page.</p>
```

## Blogger
```
<p>&nbsp;Map by Warren Woodhouse</p><p><iframe src="https://warrenwoodhouse.github.io/maps/template/?embed=1" width="100%" height="600" frameborder="0" allowfullscreen></iframe></p><p><a href="https://warrenwoodhouse.github.io/maps/template">CLICK HERE</a> to check out the map on my GitHub page.</p>
```

## BB Code
```
Map by Warren Woodhouse.
[iframe=100%,700]https://warrenwoodhouse.github.io/maps/template/?embed=1[/iframe]
[url=https://warrenwoodhouse.github.io/maps/template]CLICK HERE[/url] to check out the map on my GitHub page.
```

# Map Frame and Search Box Only

Add `?embed=1` to a map address and the interactive map logo, marker search box, search results, progress line and map frame show. The sticky header, hero text, share buttons and hint text stay hidden, so the embed sits neatly inside a blog post or web page. Zoom controls, the filter menu, markers and popups all keep working inside the frame.

Direct embed addresses:

- Grand Theft Auto VI: `https://warrenwoodhouse.github.io/maps/gta/vi/?embed=1`
- Grand Theft Auto VI state map: `https://warrenwoodhouse.github.io/maps/gta/vi/state/?embed=1`
- Cyberpunk 2077: `https://warrenwoodhouse.github.io/maps/cyberpunk/2077/?embed=1`
- Everybody's Gone To The Rapture: `https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/?embed=1`

Every other map on the site embeds through the wrapper page. Put the map folder after `map=`:

`https://warrenwoodhouse.github.io/maps/embed/?map=saintsrow/reboot`

Swap `saintsrow/reboot` for any other map folder, for example `gta/iv`, `gta/v`, `saintsrow/thethird`, `thealters` or `fantasy/floralworld`. Extra settings pass through unchanged, so filters and single markers embed too:

- Filtered: `https://warrenwoodhouse.github.io/maps/gta/vi/?embed=1&filters=tollbooth`
- One marker: `https://warrenwoodhouse.github.io/maps/cyberpunk/2077/?embed=1&marker=metrostation-2`
- Region: `https://warrenwoodhouse.github.io/maps/gta/vi/?embed=1&region=vicecity`

## HTML - Map Frame and Search Box Only
```html
<p>Map by Warren Woodhouse</p>
<iframe src="https://warrenwoodhouse.github.io/maps/gta/vi/?embed=1" width="100%" height="700" style="border:0" loading="lazy" allowfullscreen title="Grand Theft Auto VI Interactive Map"></iframe>
<p><a href="https://warrenwoodhouse.github.io/maps/gta/vi/">CLICK HERE</a> to check out the map on my GitHub page.</p>
```

Cyberpunk 2077:

```html
<p>Map by Warren Woodhouse</p>
<iframe src="https://warrenwoodhouse.github.io/maps/cyberpunk/2077/?embed=1" width="100%" height="700" style="border:0" loading="lazy" allowfullscreen title="Cyberpunk 2077 Interactive Map"></iframe>
<p><a href="https://warrenwoodhouse.github.io/maps/cyberpunk/2077/">CLICK HERE</a> to check out the map on my GitHub page.</p>
```

Everybody's Gone To The Rapture:

```html
<p>Map by Warren Woodhouse</p>
<iframe src="https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/?embed=1" width="100%" height="700" style="border:0" loading="lazy" allowfullscreen title="Everybody's Gone To The Rapture Interactive Map"></iframe>
<p><a href="https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/">CLICK HERE</a> to check out the map on my GitHub page.</p>
```

Any other map through the wrapper:

```html
<p>Map by Warren Woodhouse</p>
<iframe src="https://warrenwoodhouse.github.io/maps/embed/?map=saintsrow/reboot" width="100%" height="700" style="border:0" loading="lazy" allowfullscreen title="Interactive Map by Warren Woodhouse"></iframe>
```

## Blogger - Map Frame and Search Box Only

Paste this in the HTML view of a Blogger post:

```html
<p>Map by Warren Woodhouse</p>
<iframe src="https://warrenwoodhouse.github.io/maps/gta/vi/?embed=1" width="100%" height="600" frameborder="0" allowfullscreen title="Grand Theft Auto VI Interactive Map"></iframe>
<p><a href="https://warrenwoodhouse.github.io/maps/gta/vi/">CLICK HERE</a> to check out the map on my GitHub page.</p>
```

Swap the address for the Cyberpunk 2077, Everybody's Gone To The Rapture or wrapper address above to embed a different map.

## BB Code - Map Frame and Search Box Only

For forums with an iframe BB Code tag:

```
Map by Warren Woodhouse.
[iframe=100%,700]https://warrenwoodhouse.github.io/maps/gta/vi/?embed=1[/iframe]
[url=https://warrenwoodhouse.github.io/maps/gta/vi/]CLICK HERE[/url] to check out the map on my GitHub page.
```

Some forums use a fixed size instead, for example `[iframe=800,600]https://warrenwoodhouse.github.io/maps/cyberpunk/2077/?embed=1[/iframe]`. If a forum has no iframe tag, link the embed address directly and it still opens showing the map logo, search box and map frame.
 
## WordPress - Map Frame and Search Box Only

Self-hosted WordPress: add a Custom HTML block and paste the HTML code above. WordPress.com removes iframes on free plans, so there the map cannot embed directly; link the embed address instead, or use a paid plan that allows custom HTML.

## Tumblr - Map Frame and Search Box Only

Create a text post, switch the editor to HTML, then paste the HTML code above. Tumblr keeps iframes in posts, so the search box and map frame show inside the post.

## Ghost - Map Frame and Search Box Only

Add an HTML card in the editor and paste the HTML code above.

## Substack - Map Frame and Search Box Only

Substack does not allow custom iframes in posts. Add the embed address as a link, for example `https://warrenwoodhouse.github.io/maps/gta/vi/?embed=1`, and readers open the search box and map frame on their own page.

## Medium - Map Frame and Search Box Only

Medium does not allow custom iframes either. Paste the embed address on its own line to create a link card, or link it from your text.

## Squarespace, Wix, Webs and FreeWebs - Map Frame and Search Box Only

Squarespace: add an Embed block, choose Code Snippet, then paste the HTML code above.

Wix/Webs/FreeWebs: add an Embed HTML element and paste the HTML code above.

## Notion - Map Frame and Search Box Only

Type `/embed`, choose Embed, then paste the embed address, for example `https://warrenwoodhouse.github.io/maps/gta/vi/?embed=1`. Drag the block edges to size the map frame.

## GitBook - Map Frame and Search Box Only

Add an Embed block and paste the embed address. GitBook shows the search box and map frame inside the page.

## MediaWiki - Map Frame and Search Box Only

With the Widgets or iframe extension enabled, use the iframe tag your wiki provides, pointing at the embed address, for example:

```
<iframe src="https://warrenwoodhouse.github.io/maps/template/?embed=1" width="100%" height="700" frameborder="0"></iframe>
```

Without an iframe extension, MediaWiki strips the tag for safety, so link the embed address instead.

## DokuWiki - Map Frame and Search Box Only

With the iframe plugin installed:

```
{{url>https://warrenwoodhouse.github.io/maps/template/?embed=1 100%,700}}
```

## Confluence - Map Frame and Search Box Only

Insert the iframe macro and paste the embed address, for example `https://warrenwoodhouse.github.io/maps/template/?embed=1`, then set the width to 100% and the height to 700.

## Fandom/Wikia - Map Frame and Search Box Only

Most hosted wikis strip iframes. Link the embed address from the article and the map opens showing the map logo, search box and map frame.

## TrueTrophies - Map Frame and Search Box Only

TrueTrophies has no public API for embedding maps, and its pages are not offered as iframe embeds. What TrueTrophies does offer is a GamerCard: a live image of your PlayStation trophy stats, created from the My GamerCard page in your social settings or gamer menu, with ready-made HTML and BB Code links that update every time your account is scanned. Source: https://www.truetrophies.com/n5769/truetrophies-gamercards

HTML, for blogs and websites. Swap `YourPSNID` for your PlayStation Network ID:

```html
<a href="https://www.truetrophies.com/YourPSNID.htm"><img src="https://www.truetrophies.com/gamercards/YourPSNID.png" alt="TrueTrophies GamerCard"></a>
```

BB Code, for forum signatures and posts:

```
[url=https://www.truetrophies.com/YourPSNID.htm][img]https://www.truetrophies.com/gamercards/YourPSNID.png[/img][/url]
```

Use the exact links your own My GamerCard page gives you where they differ, since designs and shapes change the image address. To show a map beside your GamerCard on a blog or forum, put the map iframe code from the HTML or BB Code sections above next to the GamerCard code. On TrueTrophies itself, link the embed address from a blog post or forum post rather than pasting iframe code, since the site does not run member-supplied iframes.

# Linked Map Preview Workaround

Where iframes are stripped, use this preview image as a linked picture. It showcases the map markers themselves: counted cluster bubbles across the whole of Leonida on the left, as the map shows them zoomed out, plus a Vice City zoom inset with the actual category icons at their marker positions. It opens the GTA VI embed view showing the map logo, search box and map frame.

BB Code, for TrueTrophies posts and signatures where image BB Code is allowed:

```
[url=https://warrenwoodhouse.github.io/maps/template/?embed=1][img]https://warrenwoodhouse.github.io/maps/embed/template-map-preview.png[/img][/url]
```

HTML, for blogs and websites:

```html
<a href="https://warrenwoodhouse.github.io/maps/template/?embed=1"><img src="https://warrenwoodhouse.github.io/maps/embed/template-map-preview.png" alt="Template Map by Warren Woodhouse" width="800" style="max-width:100%;height:auto;border:0"></a>
```

The preview is a picture, so the map itself opens after a click rather than running inside the TrueTrophies page. A true in-page embed would need TrueTrophies to whitelist iframe embeds for the map address.

# Testing Embeds

Some platforms show embeds differently to the site admin and to visitors, so test both before publishing:

## Visitor Views - Testing Embeds
- Open the post as a visitor, signed out or in a private window. The map logo, search box and map frame should show, with zoom controls and the filter menu working.

## Admin Views - Testing Embeds
- Open the same post as admin. Editor previews sometimes block iframes or show a placeholder while the published page works, and the reverse happens too, so the visitor view is the one that counts.
- WordPress.com, Substack, Medium and hosted wikis strip iframe code for non-admin or free-plan users even when the editor accepts it. Where the frame vanishes for visitors, use the link or GamerCard image methods above instead.
- Check the embed at phone width as well as desktop width, and tap a marker to confirm the popup opens inside the frame.
- If an old cached copy shows the full page instead of embed mode, refresh once. The maps update their offline cache with each release, and the embed view takes over on the next load.

# Map Editing
## Maps Header Plugin
Those who are currently using my maps or are using Leaflet maps, I’ve created a plugin that shows a sticky header at the top of every map page. This is my code as shown on my map pages. This code goes at the top, just underneath the `<body>` tag.

```
<!-- Maps Header Plugin -->
<!-- Author: Warren Woodhouse - github.com/warrenwoodhouse -->
<!-- Documentation & Embed URL: warrenwoodhouse.github.io/maps/plugins/header -->
<script src="https://warrenwoodhouse.github.io/maps/plugins/header/plugin.js"></script>
<site-header brand="maps" data-brand="maps"></site-header>
```

If you want to use a custom version of this plugin yourself, [CLICK HERE](https://github.com/warrenwoodhouse/header) to check out Template Repository for the Header Plugin.
