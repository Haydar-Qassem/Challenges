import { useEffect, useMemo, useRef, useState } from "react";

import { geoNaturalEarth1, geoPath } from "d3-geo";

import { arabWorldFeatures } from "../../data/arab-world/worldMap";
import { countries } from "../../data/arab-world/countries";

import useMapSelection from "../../hooks/useMapSelection";

import CountryShape from "../../components/arab-world/CountryShape";
import CountryDashboard from "../../components/arab-world/Dashboard/CountryDashboard";
import CountryInfoPopup from "../../components/arab-world/CountryInfoPopup";

import { MapLayout, MapPanel, MapViewport, MapSvg } from "./styles";

const WIDTH = 1000;
const HEIGHT = 650;
const POPUP_WIDTH = 220;
const POPUP_HEIGHT = 190;

function ArabWorldMap() {
  const viewportRef = useRef(null);
  const svgRef = useRef(null);

  const [hoveredId, setHoveredId] = useState(null);
  const [popupPosition, setPopupPosition] = useState(null);
  const [shareMessage, setShareMessage] = useState("");

  const { selectedId, selectCountry, resetSelection } = useMapSelection();

  // Prepare geographic features
  const mapCountries = useMemo(() => {
    const projection = geoNaturalEarth1().fitExtent(
      [
        [20, 20],
        [WIDTH - 20, HEIGHT - 20],
      ],
      arabWorldFeatures,
    );

    const pathGenerator = geoPath(projection);

    return arabWorldFeatures.features
      .map((feature) => {
        const id = String(feature.id).padStart(3, "0");

        const info = countries.find((country) => country.id === id);

        if (!info) return null;

        return {
          ...info,
          id,
          path: pathGenerator(feature),
          centroid: pathGenerator.centroid(feature),
          bounds: pathGenerator.bounds(feature),
        };
      })
      .filter(Boolean);
  }, []);

  const popupCountryId = selectedId || hoveredId;
  const popupCountry = mapCountries.find(
    (country) => country.id === popupCountryId,
  );

  // Zoom state
  const [zoom, setZoom] = useState({
    x: 0,
    y: 0,
    scale: 1,
  });

  // Zoom toward the selected country
  useEffect(() => {
    if (!selectedId) {
      setZoom({ x: 0, y: 0, scale: 1 });
      return;
    }

    const country = mapCountries.find((item) => item.id === selectedId);

    if (!country) return;

    const [[x0, y0], [x1, y1]] = country.bounds;

    const countryWidth = x1 - x0;
    const countryHeight = y1 - y0;

    const scale = Math.min(
      3.2,
      Math.max(1.4, 420 / Math.max(countryWidth, countryHeight, 1)),
    );

    const centerX = country.centroid[0];
    const centerY = country.centroid[1];

    setZoom({
      x: WIDTH / 2 - centerX * scale,
      y: HEIGHT / 2 - centerY * scale,
      scale,
    });
  }, [selectedId, mapCountries]);

  // Position popup beside the hovered or selected country
  useEffect(() => {
    if (!popupCountryId || !viewportRef.current || !svgRef.current) {
      setPopupPosition(null);
      return;
    }

    const updatePosition = () => {
      const path = svgRef.current.querySelector(
        `[data-country-id="${popupCountryId}"]`,
      );

      if (!path || !viewportRef.current) return;

      const countryRect = path.getBoundingClientRect();
      const viewportRect = viewportRef.current.getBoundingClientRect();

      const countryCenterX = countryRect.left + countryRect.width / 2;

      const countryCenterY = countryRect.top + countryRect.height / 2;

      const popupWidth = Math.min(POPUP_WIDTH, viewportRect.width - 10);

      let x;

      if (countryCenterX < viewportRect.left + viewportRect.width / 2) {
        x = countryRect.right - viewportRect.left + 12;
      } else {
        x = countryRect.left - viewportRect.left - popupWidth - 12;
      }

      let y = countryCenterY - viewportRect.top - POPUP_HEIGHT / 2;

      x = Math.max(5, Math.min(x, viewportRect.width - popupWidth - 5));

      y = Math.max(5, Math.min(y, viewportRect.height - POPUP_HEIGHT - 5));

      setPopupPosition({ x, y });
    };

    updatePosition();
  }, [popupCountryId, zoom]);

  const handleShare = async (id) => {
    const url = new URL(window.location.href);
    url.searchParams.set("country", id);

    try {
      await navigator.clipboard.writeText(url.toString());
      setShareMessage("Link copied!");
    } catch {
      window.prompt("Copy this link:", url.toString());
    }
  };

  return (
    <MapLayout>
      <MapPanel>
        {/* <MapHeader>
          <div>
            <h2>Arab World Explorer</h2>
            <span>Explore 21 countries</span>
          </div>

          <ResetButton onClick={handleReset}>Reset View</ResetButton>
        </MapHeader> */}

        <MapViewport
          ref={viewportRef}
          onPointerLeave={() => {
            setHoveredId(null);
            setShareMessage("");
          }}
        >
          <MapSvg
            ref={svgRef}
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            preserveAspectRatio="xMidYMid meet"
          >
            <g
              className={`map-world ${selectedId ? "isolated" : ""}`}
              transform={`translate(${zoom.x} ${zoom.y}) scale(${zoom.scale})`}
            >
              {mapCountries.map((country) => (
                <CountryShape
                  key={country.id}
                  country={country}
                  selected={selectedId === country.id}
                  onHover={setHoveredId}
                  onSelect={selectCountry}
                />
              ))}
            </g>
          </MapSvg>

          <CountryInfoPopup
            country={popupCountry}
            position={popupPosition}
            onShare={handleShare}
          />

          {shareMessage && <div className="share-feedback">{shareMessage}</div>}
        </MapViewport>
      </MapPanel>

      <CountryDashboard countries={countries} selectedId={selectedId} />
    </MapLayout>
  );
}

export default ArabWorldMap;
