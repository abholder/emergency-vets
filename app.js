// app.js — renders the map and clinic list from data.js (HOME + CLINICS)

function milesBetween(lat1, lng1, lat2, lng2) {
  const R = 3958.8; // Earth radius in miles
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function directionsUrl(address) {
  return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(address);
}

function telHref(phone) {
  const digits = phone.replace(/[^\d+]/g, "");
  return "tel:" + digits;
}

document.addEventListener("DOMContentLoaded", () => {
  // Sort clinics by distance from HOME
  const clinics = CLINICS
    .map((c) => ({ ...c, distance: milesBetween(HOME.lat, HOME.lng, c.lat, c.lng) }))
    .sort((a, b) => a.distance - b.distance);

  // ---- Map ----
  const map = L.map("map").setView([HOME.lat, HOME.lng], 7);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 18
  }).addTo(map);

  // Home marker
  L.circleMarker([HOME.lat, HOME.lng], {
    radius: 8,
    color: "#1f2430",
    fillColor: "#1f2430",
    fillOpacity: 1
  }).addTo(map).bindPopup(`<strong>${HOME.label}</strong>`);

  const markers = {};

  clinics.forEach((c, i) => {
    const marker = L.marker([c.lat, c.lng]).addTo(map);
    marker.bindPopup(
      `<strong>${c.name}</strong><br>${c.address}<br>${c.hours}<br>` +
      `<a href="${directionsUrl(c.address)}" target="_blank" rel="noopener">Get Directions</a>`
    );
    marker.on("click", () => highlightCard(i));
    markers[i] = marker;
  });

  // ---- Card list ----
  const list = document.getElementById("clinic-list");
  clinics.forEach((c, i) => {
    const card = document.createElement("div");
    card.className = "clinic-card";
    card.id = `clinic-${i}`;

    const badge = c.open24_7
      ? `<span class="badge open247">Open 24/7</span>`
      : `<span class="badge hours">After-Hours / Limited</span>`;

    card.innerHTML = `
      <div class="clinic-top">
        <div>
          ${badge}
          <p class="clinic-name">${c.name}</p>
        </div>
        <div class="distance">${c.distance.toFixed(0)} mi</div>
      </div>
      <p class="clinic-address">${c.address}</p>
      <p class="clinic-hours">${c.hours}</p>
      ${c.notes ? `<p class="clinic-notes">${c.notes}</p>` : ""}
      <div class="clinic-actions">
        <a class="btn directions" href="${directionsUrl(c.address)}" target="_blank" rel="noopener">Get Directions</a>
        <a class="btn call" href="${telHref(c.phone)}">Call ${c.phone}</a>
      </div>
    `;

    card.addEventListener("click", () => {
      map.setView([c.lat, c.lng], 12);
      markers[i].openPopup();
    });

    list.appendChild(card);
  });

  function highlightCard(i) {
    document.querySelectorAll(".clinic-card").forEach((el) => el.classList.remove("highlight"));
    const el = document.getElementById(`clinic-${i}`);
    if (el) {
      el.classList.add("highlight");
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
});
