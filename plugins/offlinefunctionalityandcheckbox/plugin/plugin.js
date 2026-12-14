(function () {
    const path = window.location.pathname;
    const scopePath = path.endsWith('/')
        ? path
        : path.endsWith('.html')
            ? path.slice(0, path.lastIndexOf('/') + 1)
            : `${path}/`;
    const storageKey = `map-location-status:${scopePath}`;
    let statuses = {};
    const locationMarkers = new Map();
    try {
        statuses = JSON.parse(window.localStorage.getItem(storageKey) || '{}');
        if (!statuses || typeof statuses !== 'object' || Array.isArray(statuses)) {
            statuses = {};
        }
    } catch (error) {
        console.error('Unable to read saved map location statuses.', error);
    }
    const escapeAttribute = value => String(value).replace(/[&"<>']/g, character => ({
        '&': '&amp;',
        '"': '&quot;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;'
    })[character]);
    window.MapFeatures = {
        locationFoundControl(id) {
            const markerId = escapeAttribute(id);
            const found = statuses[id] === true;
            return `<label class="location-found-control"><input type="checkbox" data-location-found="${markerId}" aria-label="Location found"${found ? ' checked' : ''}><span data-location-found-label="${markerId}">${found ? 'Found' : 'Not found'}</span></label>`;
        },
        registerLocationMarker(id, marker) {
            const markerId = String(id);
            let markers = locationMarkers.get(markerId);
            if (!markers) {
                markers = new Set();
                locationMarkers.set(markerId, markers);
            }
            markers.add(marker);
            const updateMarkerOpacity = () => {
                const icon = marker.getElement();
                if (icon) {
                    icon.style.opacity = statuses[markerId] === true ? '0.5' : '';
                }
            };
            marker.on('add', updateMarkerOpacity);
            updateMarkerOpacity();
        }
    };
    document.addEventListener('change', event => {
        const checkbox = event.target.closest('[data-location-found]');
        if (!checkbox) {
            return;
        }
        const id = checkbox.dataset.locationFound;
        statuses[id] = checkbox.checked;
        try {
            window.localStorage.setItem(storageKey, JSON.stringify(statuses));
        } catch (error) {
            console.error('Unable to save map location status.', error);
        }
        const label = checkbox.parentElement.querySelector('[data-location-found-label]');
        if (label) {
            label.textContent = checkbox.checked ? 'Found' : 'Not found';
        }
        locationMarkers.get(id)?.forEach(marker => {
            const icon = marker.getElement();
            if (icon) {
                icon.style.opacity = checkbox.checked ? '0.5' : '';
            }
        });
    });
    const style = document.createElement('style');
    style.textContent = '.location-found-control{display:flex;align-items:center;gap:6px;margin:10px 0;font-size:16px;cursor:pointer}.location-found-control input{width:18px;height:18px;cursor:pointer}#offline-status{position:fixed;right:10px;bottom:10px;z-index:1000;padding:6px 10px;border-radius:4px;background:#222;color:#fff;font:14px sans-serif;display:none}';
    document.head.appendChild(style);
    const offlineStatus = document.createElement('div');
    offlineStatus.id = 'offline-status';
    offlineStatus.textContent = 'Offline - saved map data';
    document.addEventListener('DOMContentLoaded', () => document.body.appendChild(offlineStatus));
    const updateOnlineStatus = () => {
        offlineStatus.style.display = window.navigator.onLine ? 'none' : 'block';
    };
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
    updateOnlineStatus();
    if ('serviceWorker' in navigator) {
        const workerUrl = new URL('service-worker.js', `${window.location.origin}${scopePath}`);
        navigator.serviceWorker.register(workerUrl, { scope: scopePath })
            .catch(error => console.error('Unable to enable offline map support.', error));
    }
})();
