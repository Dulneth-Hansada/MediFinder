function PinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}

function PrototypeMapSvg() {
  return (
    <svg
      viewBox="0 0 800 440"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Base Map Canvas */}
      <rect width="800" height="440" fill="#F1F5F9" />

      {/* Subtle Park / Campus Green Zones */}
      <rect x="92" y="268" width="166" height="104" rx="16" fill="#DCFCE7" fillOpacity="0.82" />
      <rect x="502" y="294" width="214" height="84" rx="16" fill="#DCFCE7" fillOpacity="0.88" />

      {/* Curved Badulu Oya River */}
      <path
        d="M-20 132 C 130 120, 260 112, 390 100 C 520 88, 660 106, 820 144"
        stroke="#DBEAFE"
        strokeWidth="36"
        strokeLinecap="round"
      />
      <path
        d="M-20 132 C 130 120, 260 112, 390 100 C 520 88, 660 106, 820 144"
        stroke="#BFDBFE"
        strokeOpacity="0.55"
        strokeWidth="12"
        strokeLinecap="round"
      />

      {/* Primary & Secondary Road Grid */}
      <g stroke="#FFFFFF" strokeLinecap="round">
        {/* Horizontal / Arterial Roads */}
        <path d="M-20 156 L820 218" strokeWidth="10" />
        <path d="M-20 294 L820 284" strokeWidth="9" />
        <path d="M298 118 L518 110" strokeWidth="6" />
        {/* Vertical / Connector Roads */}
        <path d="M128 -10 L156 450" strokeWidth="8" />
        <path d="M316 -10 L306 450" strokeWidth="9" />
        <path d="M512 -10 L488 450" strokeWidth="11" />
        <path d="M640 200 L664 450" strokeWidth="7" />
      </g>

      {/* Faint Road Edge Outlines for Crispness */}
      <g stroke="#CBD5E1" strokeOpacity="0.55" strokeWidth="1">
        <path d="M-20 151 L820 213" />
        <path d="M-20 161 L820 223" />
        <path d="M-20 290 L820 280" />
        <path d="M-20 298 L820 288" />
        <path d="M124 -10 L152 450" />
        <path d="M132 -10 L160 450" />
        <path d="M312 -10 L302 450" />
        <path d="M320 -10 L310 450" />
        <path d="M507 -10 L483 450" />
        <path d="M517 -10 L493 450" />
      </g>

      {/* Subtle Map Place Labels */}
      <text
        x="114"
        y="120"
        fill="#64748B"
        fontSize="12"
        fontWeight="600"
        fontFamily="Inter, system-ui, sans-serif"
      >
        Badulu Oya
      </text>
      <text
        x="360"
        y="236"
        fill="#475569"
        fontSize="13"
        fontWeight="600"
        fontFamily="Inter, system-ui, sans-serif"
      >
        Badulla Town
      </text>
      <text
        x="612"
        y="344"
        fill="#15803D"
        fontSize="12"
        fontWeight="600"
        fontFamily="Inter, system-ui, sans-serif"
      >
        University Zone
      </text>
    </svg>
  );
}

const MIN_ZOOM = 0.85;
const MAX_ZOOM = 1.45;
const ZOOM_STEP = 0.15;

export default function PharmacyMapPanel({
  sectorLabel,
  userMarker,
  pharmacies,
  selectedPharmacy,
  onSelectPharmacy,
  zoom,
  onZoomChange,
}) {
  const handleZoomIn = () => {
    onZoomChange(Math.min(MAX_ZOOM, Number((zoom + ZOOM_STEP).toFixed(2))));
  };

  const handleZoomOut = () => {
    onZoomChange(Math.max(MIN_ZOOM, Number((zoom - ZOOM_STEP).toFixed(2))));
  };

  return (
    <div className="np-map-card">
      {/* Interactive Visual Prototype Map */}
      <div className="np-map" role="region" aria-label={`Prototype pharmacy map for ${sectorLabel}`}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `scale(${zoom})`,
            transformOrigin: "55% 50%",
            transition: "transform 180ms ease",
          }}
        >
          <PrototypeMapSvg />

          {/* Mock User Location Marker */}
          <div
            className="me-dot"
            style={{ left: `${userMarker.x}%`, top: `${userMarker.y}%` }}
            aria-label="Mock user reference location"
          >
            <div className="dot" />
            <span>Your Location</span>
          </div>

          {/* Interactive Pharmacy Markers */}
          {pharmacies.map((pharmacy) => {
            const isSelected = selectedPharmacy?.id === pharmacy.id;
            return (
              <button
                key={pharmacy.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelectPharmacy(pharmacy.id)}
                className={`mpin${isSelected ? " on" : ""}`}
                style={{ left: `${pharmacy.mapPos.x}%`, top: `${pharmacy.mapPos.y}%` }}
              >
                <PinIcon />
                <span>
                  {pharmacy.shortName} ({pharmacy.distanceKm.toFixed(1)}km)
                </span>
              </button>
            );
          })}
        </div>

        {/* Top-Left Sector Pill */}
        <div className="map-pill-top">
          <i aria-hidden="true" />
          <span>Prototype Map &bull; {sectorLabel}</span>
        </div>

        {/* Top-Right Zoom Controls */}
        <div className="map-zoom" role="group" aria-label="Map zoom controls">
          <button
            type="button"
            onClick={handleZoomIn}
            disabled={zoom >= MAX_ZOOM}
            aria-label="Zoom in"
            style={{ opacity: zoom >= MAX_ZOOM ? 0.45 : 1 }}
          >
            +
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={zoom <= MIN_ZOOM}
            aria-label="Zoom out"
            style={{ opacity: zoom <= MIN_ZOOM ? 0.45 : 1 }}
          >
            &minus;
          </button>
        </div>
      </div>

      {/* Selected Pharmacy Details Panel */}
      {selectedPharmacy ? (
        <div className="np-map-info">
          <div>
            <div className="meta">
              <span
                className="badge-km"
                style={
                  selectedPharmacy.openNow
                    ? undefined
                    : { background: "#F1F5F9", color: "#475569" }
                }
              >
                {selectedPharmacy.openNow ? "Open Now" : "Closed"}
              </span>
              <span>
                {selectedPharmacy.phone} &bull; {selectedPharmacy.distanceKm.toFixed(1)} km away
              </span>
            </div>
            <h3>{selectedPharmacy.name}</h3>
            <p>{selectedPharmacy.address}</p>
          </div>

          <a href="#medicines" className="btn">
            View Stock
          </a>
        </div>
      ) : (
        <div className="np-map-info">
          <div>
            <h3>No pharmacies in current filter</h3>
            <p>Adjust the search radius or filter checkboxes to view pharmacies on the map.</p>
          </div>
        </div>
      )}

      {/* Prototype Attribution Footer */}
      <div className="np-map-attr">
        <span>MediFinder Interactive Map Prototype (Mock Layout)</span>
        <span>Frontend prototype &bull; Static sample pharmacy data</span>
      </div>
    </div>
  );
}
