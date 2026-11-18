async function initMap() {
  const mapElement = document.getElementById('map');
  if (!mapElement) return;

  // 1. Retrieve Mapbox token
  const token = (typeof mapToken !== 'undefined' && mapToken) 
    ? mapToken 
    : (mapElement.dataset.token || '');

  if (!token) {
    console.error("Mapbox token is missing.");
    mapElement.innerHTML = '<div class="alert alert-warning m-3 text-center">Map could not be loaded (Token missing).</div>';
    return;
  }

  if (typeof mapboxgl === 'undefined') {
    console.error("Mapbox GL JS library failed to load.");
    return;
  }

  mapboxgl.accessToken = token;

  // 2. Extract listing information
  let title = "Listing Location";
  let locationText = "";
  let coordinates = null;

  if (typeof listing !== 'undefined' && listing) {
    title = listing.title || title;
    locationText = [listing.location, listing.country].filter(Boolean).join(", ");
    if (
      listing.geometry && 
      Array.isArray(listing.geometry.coordinates) && 
      listing.geometry.coordinates.length === 2
    ) {
      const lng = Number(listing.geometry.coordinates[0]);
      const lat = Number(listing.geometry.coordinates[1]);
      // Check that it's valid and not the placeholder Delhi coordinates
      if (!isNaN(lng) && !isNaN(lat) && !(Math.abs(lng - 77.209) < 0.01 && Math.abs(lat - 28.6139) < 0.01)) {
        coordinates = [lng, lat];
      }
    }
  }

  // Fallback to data attributes
  if (!coordinates && mapElement.dataset) {
    title = mapElement.dataset.title || title;
    if (!locationText && mapElement.dataset.location) {
      locationText = mapElement.dataset.location;
    }
    if (mapElement.dataset.coordinates) {
      try {
        const parsed = JSON.parse(mapElement.dataset.coordinates);
        if (Array.isArray(parsed) && parsed.length === 2) {
          const lng = Number(parsed[0]);
          const lat = Number(parsed[1]);
          if (!isNaN(lng) && !isNaN(lat) && !(Math.abs(lng - 77.209) < 0.01 && Math.abs(lat - 28.6139) < 0.01)) {
            coordinates = [lng, lat];
          }
        }
      } catch (e) {}
    }
  }

  // 3. If listing does not have specific coordinates, geocode its unique address!
  if (!coordinates && locationText) {
    try {
      const res = await fetch(`https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(locationText)}.json?access_token=${token}&limit=1`);
      const data = await res.json();
      if (data && data.features && data.features.length > 0) {
        coordinates = data.features[0].center; // [lng, lat]
      }
    } catch (err) {
      console.warn("Geocoding fetch failed:", err);
    }
  }

  // Final fallback only if location cannot be found
  if (!coordinates) {
    coordinates = [77.2090, 28.6139];
  }

  // 4. Create the Mapbox map centered on THIS listing's specific location
  const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/streets-v12',
    center: coordinates,
    zoom: 9
  });

  // Add zoom and rotation controls
  map.addControl(new mapboxgl.NavigationControl());

  // Add marker with popup for this listing
  const popupHTML = `
    <h6 class="fw-bold mb-1">${title}</h6>
    <p class="text-muted small mb-0">${locationText || "Exact location provided after booking"}</p>
  `;

  new mapboxgl.Marker({ color: '#fe424d' })
    .setLngLat(coordinates)
    .setPopup(new mapboxgl.Popup({ offset: 25 }).setHTML(popupHTML))
    .addTo(map);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMap);
} else {
  initMap();
}
