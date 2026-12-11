class MapHeader extends HTMLElement {
     connectedCallback() {
         if (!this.shadowRoot) {
             this.attachShadow({ mode: 'open' });
         }

         this.render();
     }

     render() {
         const style = document.createElement('style');
         style.textContent = `
             @import url('https://warrenwoodhouse.github.io/maps/plugins/banner/stylesheet.css');

             :host {
                 display: block;
                 flex: 0 0 auto;
             }

             .banner {
                 position: sticky;
                 top: 0;
                 z-index: 1000;
                 display: flex;
                 align-items: center;
                 gap: 1.5rem;
                 box-sizing: border-box;
                 width: 100%;
                 min-height: 72px;
                 padding: 0.75rem clamp(1rem, 3vw, 2rem);
                 background: #ff0000;
                 border-bottom: 1px solid #e5e7eb;
                 box-shadow: 0 2px 8px rgb(0 0 0 / 12%);
                 color: #161616;
             }

             .heading {
                 margin: 10px;
                 color: #ffffff;
             }

             .brand {
                 display: inline-flex;
                 flex: 0 0 auto;
                 align-items: center;
             }

             .brand img {
                 display: block;
                 width: auto;
                 max-width: min(160px, 30vw);
                 max-height: 44px;
                 object-fit: contain;
             }

             .page-title {
                 flex: 1 1 auto;
                 min-width: 0;
                 margin: 0;
                 overflow: hidden;
                 font: 600 1rem/1.3 system-ui, sans-serif;
                 text-overflow: ellipsis;
                 white-space: nowrap;
             }

             .all-maps {
                 flex: 0 0 auto;
                 color: #185abc;
                 font: 600 0.95rem/1.3 system-ui, sans-serif;
                 text-decoration: none;
             }

             .all-maps:hover,
             .all-maps:focus-visible {
                 color: #043f77;
                 text-decoration: underline;
             }

             @media (max-width: 480px) {
                 .banner {
                     gap: 0.75rem;
                     min-height: 64px;
                     padding: 0.5rem 0.75rem;
                 }

                 .brand img {
                     max-height: 36px;
                 }

                 .page-title {
                     font-size: 0.875rem;
                 }

                 .header-heading {
                 color: white;
                 margin: 10px;
                 position: absolute;
                 }
             }
         `;
          
          const heading = document.createElement('heading');
          heading.className = 'heading';
          heading.textContent = '<p style="color:white; margin: 10px;">Map by Warren Woodhouse. <a href="https://warrenwoodhouse.github.io/maps" style="color: #4da6ff;">CLICK HERE</a> to see more Interactive Maps.</p><p style="color:white; margin: 10px;">Select the icon to the right to open the Filters and select anywhere on the map to close the Filters list, making it easier for you to navigate.</p><p style="color:white; margin: 10px;">Love this map and want to see more? Subscribe to my YouTube by <a href="https://youtube.com/user/warrenwoodhouse" style="color: #4da6ff;">CLICKING HERE</a> to support me.</p><p style="margin: 10px;"><a href="https://www.leafletjs.com/" target="_blank"><img height="100px" width="100px" src="https://raw.githubusercontent.com/warrenwoodhouse/maps/refs/heads/main/button-poweredbyleaflet.png"></a></p>';
          heading.append(heading);
               
         const header = document.createElement('header');
         header.className = 'banner';

         const brand = document.createElement('a');
         brand.className = 'brand';
         brand.href = 'https://warrenwoodhouse.github.io/maps';
         brand.setAttribute('aria-label', 'Maps by Warren Woodhouse home');

         const logo = document.createElement('img');
         logo.src = 'https://raw.githubusercontent.com/warrenwoodhouse/maps/refs/heads/main/logo-maps.png';
         logo.alt = 'Maps by Warren Woodhouse';
         brand.append(logo);

         const title = document.createElement('h1');
         title.className = 'page-title';
         title.textContent = this.getAttribute('title') || 'Interactive Maps';

         const nav = document.createElement('nav');
         nav.setAttribute('aria-label', 'Main navigation');

         const allMaps = document.createElement('a');
         allMaps.className = 'all-maps';
         allMaps.href = 'https://warrenwoodhouse.github.io/maps';
         allMaps.textContent = 'All maps';
         nav.append(allMaps);

         this.shadowRoot.replaceChildren(style, header);
         header.append(brand, title, heading, nav);
     }
}

if (!customElements.get('map-header')) {
     customElements.define('map-header', MapHeader);
}
