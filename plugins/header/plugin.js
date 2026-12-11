     class MapHeader extends HTMLElement {
            connectedCallback() {
                this.attachShadow({ mode: 'open' });
                this.render();
            }

            render() {
                this.shadowRoot.innerHTML = `
                    <style>
                        @import url('https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css');
                        :host {
                            display: block;
                            background-color: transparent;
                            color: #ffffff;
                            font-family: 'Arial Black', sans-serif;
                        }
                        .map-heading {
                            color: #ffffff;
                            font-size: 0.75rem;
                            font-weight: 700;
                            letter-spacing: 0.1em;
                            margin-bottom: 1rem;
                            font-family: 'Arial Black', sans-serif;
                        }
                        .map-link {
                            display: block;
                            color: #4da6ff;
                            font-size: 0.875rem;
                            margin-bottom: 0.75rem;
                            text-decoration: none;
                            transition: color 0.2s ease;
                            font-family: 'Arial Black', sans-serif;
                        }
                        .map-link:hover {
                            color: #043f77;
                        }
                    </style>
                    <div class="map-heading">
                    <p style="color:white; margin: 10px;">Map by Warren Woodhouse. <a href="https://warrenwoodhouse.github.io/maps" style="color: #4da6ff;">CLICK HERE</a> to see more Interactive Maps.</p>
                    <p style="color:white; margin: 10px;">Select the icon to the right to open the Filters and select anywhere on the map to close the Filters list, making it easier for you to navigate.</p>
                    <p style="color:white; margin: 10px;">Love this map and want to see more? Subscribe to my YouTube by <a href="https://youtube.com/user/warrenwoodhouse" style="color: #4da6ff;">CLICKING HERE</a> to support me.</p>
                    </div>
                `;
            }
        }
        if (!customElements.get('map-header')) {
            customElements.define('map-header', MapHeader);
        }
