class SiteHeader extends HTMLElement {
    connectedCallback() {
        if (!this.shadowRoot) {
            this.attachShadow({ mode: 'open' });
        }

        this.render();
    }

    render() {
        const style = document.createElement('style');
        style.textContent = `
            @import url('https://warrenwoodhouse.github.io/maps/plugins/header/stylesheet.css');

            :host {
                display: block;
                position: sticky;
                top: 0;
                z-index: 1000;
            }

            .banner {
                display: flex;
                align-items: center;
                gap: clamp(0.5rem, 2vw, 1.5rem);
                box-sizing: border-box;
                width: 100%;
                min-height: 88px;
                padding: 0.75rem clamp(1rem, 3vw, 2rem);
                background: #000000;
                border-bottom: 1px solid #e5e7eb;
                box-shadow: 0 2px 8px rgb(0 0 0 / 12%);
                color: #ffffff;
            }

            .brand {
                display: inline-flex;
                flex: 0 0 auto;
                align-items: center;
            }

            .brand img,
            .project-brand {
                display: block;
                width: auto;
                max-width: min(160px, 30vw);
                max-height: 48px;
                object-fit: contain;
                background: transparent;
            }

            .project-brand {
                max-width: min(180px, 32vw);
                max-height: 60px;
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

            .site-menu {
                flex: 0 0 auto;
                max-width: min(220px, 35vw);
                padding: 0.5rem 0.75rem;
                border: 1px solid #d1d5db;
                border-radius: 0.375rem;
                background: #000000;
                color: #ffffff;
                font: 500 0.95rem/1.3 system-ui, sans-serif;
            }

            .site-menu:focus-visible {
                outline: 2px solid #ffffff;
                outline-offset: 2px;
            }

            @media (max-width: 480px) {
                .banner {
                    gap: 0.5rem;
                    min-height: 64px;
                    padding: 0.5rem 0.75rem;
                }

                .brand img {
                    max-height: 36px;
                }

                .brand img {
                    max-width: min(110px, 22vw);
                }

                .project-brand {
                    max-width: min(132px, 34vw);
                    max-height: 44px;
                }

                .page-title {
                    font-size: 0.875rem;
                }

                .site-menu {
                    max-width: 30vw;
                    padding: 0.4rem;
                    font-size: 0.8rem;
                }
            }
        `;

        const header = document.createElement('header');
        header.className = 'banner';

        const brand = document.createElement('a');
        brand.className = 'brand';
        brand.href = 'https://warrenwoodhouse.github.io/';
        brand.setAttribute('aria-label', 'Warren Woodhouse homepage');

        const logo = document.createElement('img');
        logo.src = 'https://warrenwoodhouse.github.io/header/logo.png';
        logo.alt = 'Warren Woodhouse';
        brand.append(logo);

        const brandName = this.getAttribute('data-brand')?.trim();
        const brandSlug = brandName?.toLowerCase().replace(/[^a-z0-9-]/g, '');
        if (brandName && brandSlug) {
            const projectLogo = document.createElement('img');
            projectLogo.className = 'project-brand';
            projectLogo.src = `https://warrenwoodhouse.github.io/maps/plugins/header/logos/logos-${brandSlug}.png`;
            projectLogo.alt = `${brandName} logo`;
            header.append(projectLogo);
        }

        const title = document.createElement('h1');
        title.className = 'page-title';
        title.textContent = this.getAttribute('title')?.trim() || document.title.trim() || 'Interactive Map';

        const nav = document.createElement('nav');
        nav.setAttribute('aria-label', 'Select a Map…');

        const siteMenu = document.createElement('select');
        siteMenu.className = 'site-menu';
        siteMenu.setAttribute('aria-label', 'Select a Map…');
        siteMenu.add(new Option('Loading maps…', ''));
        siteMenu.disabled = true;
        siteMenu.addEventListener('change', () => {
            if (siteMenu.value) {
                window.location.assign(siteMenu.value);
            }
        });
        nav.append(siteMenu);

        header.prepend(brand);
        header.append(title, nav);
        this.shadowRoot.replaceChildren(style, header);

        this.renderIntroduction();
        this.loadMaps(siteMenu);
    }

    renderIntroduction() {
        const previousIntroduction = this.nextElementSibling;
        if (previousIntroduction?.classList.contains('site-header-description')) {
            previousIntroduction.remove();
        }

        const introduction = document.createElement('div');
        introduction.className = 'site-header-description';

        const paragraph = (before, linkText, href, after = '', imageSrc = '', imageAlt = '') => {
    const element = document.createElement('p');
    element.style.color = '#ffffff';
    element.style.background = '#000000';
    element.style.margin = '10px';

    element.append(document.createTextNode(before));

    if (imageSrc) {
        const image = document.createElement('img');
        image.src = imageSrc;
        image.alt = imageAlt;
        image.loading = 'lazy';
        image.style.maxWidth = '100%';
        image.style.height = 'auto';
        image.style.verticalAlign = 'middle';
        element.append(image);
    }

    if (linkText) {
        const link = document.createElement('a');
        link.href = href;
        link.textContent = linkText;
        link.style.color = '#4da6ff';
        element.append(link);
    }

    if (after) {
        element.append(document.createTextNode(after));
    }

    introduction.append(element);
};

        const brandName = this.getAttribute('data-brand')?.trim();
        const brandSlug = brandName?.toLowerCase().replace(/[^a-z0-9-]/g, '');
        if (brandName && brandSlug) {
            const logoUrl = `https://warrenwoodhouse.github.io/maps/plugins/header/logos/logos-${brandSlug}.png`;
            paragraph('', '', '', '', logoUrl, `${brandName} logo`);
        }

        paragraph('Map by Warren Woodhouse. ', 'CLICK HERE', 'https://warrenwoodhouse.github.io/maps#interactive-maps', ' to see more Interactive Maps.');
        paragraph('Select the icon to the right to open the Filters and select anywhere on the map to close the Filters list, making it easier for you to navigate.');
        paragraph('Don’t forget you can scroll down on the Filters list to see what categories are available. You can also select DLCs and Editions depending on the game, in game maps only.');
        paragraph('Love this map and want to see more? Subscribe to my YouTube by ', 'CLICKING HERE', 'https://youtube.com/user/warrenwoodhouse', ' to support me.');

        this.insertAdjacentElement('afterend', introduction);
    }

    async loadMaps(siteMenu) {
        const listUrl = 'https://warrenwoodhouse.github.io/maps/list';

        try {
            const response = await fetch(listUrl, { cache: 'no-cache' });
            if (!response.ok) {
                throw new Error(`List request failed with status ${response.status}`);
            }

            const list = new DOMParser().parseFromString(await response.text(), 'text/html');
            const mapsHeading = list.querySelector('#maps');
            const mapsSection = mapsHeading?.closest('section');
            const links = mapsSection?.querySelectorAll('ul a[href]');
            if (!links?.length) {
                throw new Error('No map links were found in the #maps section on the List');
            }

            siteMenu.replaceChildren(new Option('Select a Map…', ''));
            for (const link of links) {
                const label = link.textContent.trim();
                if (label) {
                    siteMenu.add(new Option(label, new URL(link.getAttribute('href'), listUrl).href));
                }
            }
            siteMenu.disabled = siteMenu.options.length < 2;
        } catch (error) {
            siteMenu.replaceChildren(new Option('Maps unavailable', ''));
            siteMenu.disabled = true;
            console.error('Unable to load the Maps List for the site header.', error);
        }
    }
}

if (!customElements.get('site-header')) {
    customElements.define('site-header', SiteHeader);
}
