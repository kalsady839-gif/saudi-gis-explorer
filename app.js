const map = L.map("map").setView([24.6, 45.1], 6);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 18,
  attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

const searchInput = document.getElementById("searchInput");
const regionSelect = document.getElementById("regionSelect");
const categorySelect = document.getElementById("categorySelect");
const cityList = document.getElementById("cityList");
const emptyState = document.getElementById("emptyState");
const fromSelect = document.getElementById("fromSelect");
const toSelect = document.getElementById("toSelect");
const distanceResult = document.getElementById("distanceResult");

let markers = [];
let activeCity = null;

function fillSelect(select, items, valueKey, labelKey) {
  items.forEach((item) => {
    const option = document.createElement("option");
    option.value = item[valueKey];
    option.textContent = item[labelKey];
    select.appendChild(option);
  });
}

const regions = [...new Set(CITIES.map((c) => c.region))].sort();
regions.forEach((region) => {
  const option = document.createElement("option");
  option.value = region;
  option.textContent = region;
  regionSelect.appendChild(option);
});

fillSelect(fromSelect, CITIES, "nameEn", "nameAr");
fillSelect(toSelect, CITIES, "nameEn", "nameAr");
fromSelect.value = "Madinah";
toSelect.value = "Riyadh";

document.getElementById("statCities").textContent = CITIES.length;
document.getElementById("statRegions").textContent = regions.length;

function getFilteredCities() {
  const query = searchInput.value.trim().toLowerCase();
  return CITIES.filter((city) => {
    const matchesQuery =
      !query ||
      city.nameAr.includes(query) ||
      city.nameEn.toLowerCase().includes(query) ||
      city.region.includes(query);
    const matchesRegion = regionSelect.value === "all" || city.region === regionSelect.value;
    const matchesCategory = categorySelect.value === "all" || city.category === categorySelect.value;
    return matchesQuery && matchesRegion && matchesCategory;
  });
}

function popupHtml(city) {
  return `
    <strong>${city.nameAr} (${city.nameEn})</strong><br>
    ${city.description}<br>
    <span>المنطقة: ${city.region}</span><br>
    <span>الإحداثيات: ${city.lat.toFixed(4)}, ${city.lng.toFixed(4)}</span>
  `;
}

function focusCity(city, marker) {
  activeCity = city.nameEn;
  map.flyTo([city.lat, city.lng], 9, { duration: 0.8 });
  if (marker) marker.openPopup();
  renderList(getFilteredCities());
}

function render() {
  const cities = getFilteredCities();
  markers.forEach((m) => map.removeLayer(m));
  markers = [];

  cities.forEach((city) => {
    const marker = L.marker([city.lat, city.lng]).addTo(map).bindPopup(popupHtml(city));
    marker.on("click", () => { activeCity = city.nameEn; renderList(cities); });
    city._marker = marker;
    markers.push(marker);
  });

  document.getElementById("statShown").textContent = cities.length;
  renderList(cities);

  if (cities.length > 0) {
    const bounds = L.latLngBounds(cities.map((c) => [c.lat, c.lng]));
    map.fitBounds(bounds.pad(0.12));
  }
}

function renderList(cities) {
  cityList.innerHTML = "";
  emptyState.hidden = cities.length !== 0;

  cities.forEach((city) => {
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "city-item" + (activeCity === city.nameEn ? " active" : "");
    button.innerHTML = `
      <span><strong>${city.nameAr}</strong><small>${city.region} · ${city.lat.toFixed(3)}, ${city.lng.toFixed(3)}</small></span>
      <span class="badge">${CATEGORY_LABELS[city.category]}</span>
    `;
    button.addEventListener("click", () => focusCity(city, city._marker));
    li.appendChild(button);
    cityList.appendChild(li);
  });
}

// Great-circle distance in kilometres.
function haversineKm(a, b) {
  const R = 6371;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

function updateDistance() {
  const from = CITIES.find((c) => c.nameEn === fromSelect.value);
  const to = CITIES.find((c) => c.nameEn === toSelect.value);
  if (!from || !to) return;
  const km = haversineKm(from, to);
  distanceResult.textContent =
    from === to ? "اختر مدينتين مختلفتين" : `${km.toFixed(1)} كم`;
}

[searchInput, regionSelect, categorySelect].forEach((el) =>
  el.addEventListener("input", render)
);
[fromSelect, toSelect].forEach((el) => el.addEventListener("change", updateDistance));

document.getElementById("resetBtn").addEventListener("click", () => {
  searchInput.value = "";
  regionSelect.value = "all";
  categorySelect.value = "all";
  activeCity = null;
  render();
});

render();
updateDistance();
