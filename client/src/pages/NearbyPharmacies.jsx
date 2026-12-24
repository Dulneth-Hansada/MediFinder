import { useEffect, useState } from "react";

import PharmacyCard from "../components/pharmacies/PharmacyCard.jsx";
import PharmacyMapPanel from "../components/pharmacies/PharmacyMapPanel.jsx";
import { LOCATION_SECTORS, RADIUS_OPTIONS } from "../data/pharmacies.js";

function MapPinIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}

function NavigationIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polygon points="3 11 22 2 13 21 11 13 3 11" />
    </svg>
  );
}

export default function NearbyPharmacies() {
  const [locationId, setLocationId] = useState(LOCATION_SECTORS[0].id);
  const [maxRadius, setMaxRadius] = useState(10);
  const [openNowOnly, setOpenNowOnly] = useState(false);
  const [hasMedicineOnly, setHasMedicineOnly] = useState(false);
  const [selectedId, setSelectedId] = useState(LOCATION_SECTORS[0].pharmacies[0].id);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    document.title = "Nearby Pharmacies | MediFinder";
  }, []);

  const currentSector =
    LOCATION_SECTORS.find((sector) => sector.id === locationId) || LOCATION_SECTORS[0];

  const filteredPharmacies = currentSector.pharmacies.filter((pharmacy) => {
    if (pharmacy.distanceKm > maxRadius) return false;
    if (openNowOnly && !pharmacy.openNow) return false;
    if (hasMedicineOnly && !pharmacy.hasSearchedMedicine) return false;
    return true;
  });

  const selectedPharmacy =
    filteredPharmacies.find((pharmacy) => pharmacy.id === selectedId) ||
    filteredPharmacies[0] ||
    null;

  const handleLocationChange = (event) => {
    const nextSectorId = event.target.value;
    setLocationId(nextSectorId);
    const nextSector =
      LOCATION_SECTORS.find((sector) => sector.id === nextSectorId) || LOCATION_SECTORS[0];
    setSelectedId(nextSector.pharmacies[0]?.id || "");
    setZoom(1);
  };

  const handleResetFilters = () => {
    setMaxRadius(10);
    setOpenNowOnly(false);
    setHasMedicineOnly(false);
  };

  return (
    <section className="view" id="v-pharmacies" aria-label="Nearby Pharmacies">
      <div className="wrap">
        {/* Header & Filter Controls */}
        <div className="np-head">
          <div>
            <div className="np-sub">
              <MapPinIcon />
              <span>Location Discovery Prototype (FR14 &amp; FR15)</span>
            </div>
            <h1>Nearby Pharmacies</h1>
          </div>

          <div className="np-filters" role="group" aria-label="Pharmacy filters">
            <label className="np-select">
              <NavigationIcon />
              <select
                aria-label="Select location sector"
                value={locationId}
                onChange={handleLocationChange}
              >
                {LOCATION_SECTORS.map((sector) => (
                  <option key={sector.id} value={sector.id}>
                    {sector.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="np-select">
              <select
                aria-label="Select search radius"
                value={maxRadius}
                onChange={(event) => setMaxRadius(Number(event.target.value))}
              >
                {RADIUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="np-chk">
              <input
                type="checkbox"
                checked={openNowOnly}
                onChange={(event) => setOpenNowOnly(event.target.checked)}
              />
              <span>Open Now</span>
            </label>

            <label className="np-chk">
              <input
                type="checkbox"
                checked={hasMedicineOnly}
                onChange={(event) => setHasMedicineOnly(event.target.checked)}
              />
              <span>Has Searched Medicine</span>
            </label>
          </div>
        </div>

        {/* Two-Column Split Layout: Pharmacy Cards + Prototype Map */}
        <div className="np-grid">
          <div className="np-list" aria-label="Matching nearby pharmacies">
            {filteredPharmacies.length > 0 ? (
              filteredPharmacies.map((pharmacy) => (
                <PharmacyCard
                  key={pharmacy.id}
                  pharmacy={pharmacy}
                  isSelected={selectedPharmacy?.id === pharmacy.id}
                  onSelect={setSelectedId}
                />
              ))
            ) : (
              <div
                className="ph-card"
                style={{ cursor: "default", textAlign: "center", padding: "32px 20px" }}
              >
                <h3 style={{ fontSize: "16px", marginBottom: "6px" }}>
                  No pharmacies match these filters
                </h3>
                <p className="ph-addr" style={{ marginBottom: "16px" }}>
                  Try expanding the search radius or clearing active checkboxes.
                </p>
                <button type="button" onClick={handleResetFilters} className="btn sm">
                  Reset Filters
                </button>
              </div>
            )}
          </div>

          <PharmacyMapPanel
            sectorLabel={currentSector.sectorLabel}
            userMarker={currentSector.userMarker}
            pharmacies={filteredPharmacies}
            selectedPharmacy={selectedPharmacy}
            onSelectPharmacy={setSelectedId}
            zoom={zoom}
            onZoomChange={setZoom}
          />
        </div>
      </div>
    </section>
  );
}
