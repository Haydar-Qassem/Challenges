import React, { useMemo, useRef, useState } from "react";
import { geoMercator, geoPath } from "d3-geo";
import { feature, merge } from "topojson-client";
import worldAtlas from "world-atlas/countries-50m.json";
import Frame from "../../common/frame";
import Button from "../../common/button";
import {
  ARAB_COUNTRIES,
  ARAB_COUNTRIES_MAP,
  formatMetricValue,
} from "../../../data/arab-world/countries";
import {
  MapWrapper,
  TopControls,
  SearchBox,
  SearchInput,
  SearchResults,
  SearchItem,
  ZoomControls,
  MapSvg,
  ZoomGroup,
  CountryPath,
  CountryLabel,
  SelectedCountryGroup,
  GlowBasePath,
  GlowTracePath,
  PopupCard,
  PopupHeader,
  CountryTitle,
  PinBadge,
  CloseBtn,
  StatRow,
  PopupFooter,
} from "./styles";

const WIDTH = 800;
const HEIGHT = 560;
const POPUP_W = 250;
const POPUP_H = 215;

const getGeoId = (geom) => String(geom?.id ?? "").padStart(3, "0");
const isSomalilandGeom = (geom) => {
  const id = String(geom?.id ?? "");
  const name = String(geom?.properties?.name ?? "").toLowerCase();
  return id === "-99" || name.includes("somaliland");
};

// Merge TopoJSON objects to remove shared internal borders.
const buildMergedFeature = (topology, geometries, targetId) => {
  if (!geometries.length) return null;
  return {
    type: "Feature",
    id: targetId,
    isoId: targetId,
    geometry: merge(topology, geometries),
  };
};

// Find the center of the country's largest part for accurate label placement.
const getLabelPosition = (geoFeature, pathGenerator, offset = [0, 0]) => {
  let target = geoFeature;
  if (geoFeature.geometry?.type === "MultiPolygon") {
    let maxArea = -1;
    geoFeature.geometry.coordinates.forEach((coords) => {
      const poly = { type: "Polygon", coordinates: coords };
      const area = pathGenerator.area(poly);
      if (area > maxArea) {
        maxArea = area;
        target = poly;
      }
    });
  }
  const [x, y] = pathGenerator.centroid(target);
  return [x + offset[0], y + offset[1]];
};

const ArabMap = ({
  selectedId,
  onSelectCountry,
  activeMetric,
  onSendToCompare,
}) => {
  const containerRef = useRef(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [hoverPos, setHoverPos] = useState({ x: 20, y: 20 });
  const [manualScale, setManualScale] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [copied, setCopied] = useState(false);

  const { arabFeatures, pathGenerator } = useMemo(() => {
    const countriesObj = worldAtlas.objects.countries;
    const allGeoms = countriesObj.geometries;

    const palestineGeoms = allGeoms.filter((g) => {
      const id = getGeoId(g);
      return id === "275" || id === "376";
    });

    const somaliaGeoms = allGeoms.filter(
      (g) => getGeoId(g) === "706" || isSomalilandGeom(g),
    );

    const mergedPalestine = buildMergedFeature(
      worldAtlas,
      palestineGeoms,
      "275",
    );
    const mergedSomalia = buildMergedFeature(worldAtlas, somaliaGeoms, "706");

    const excludedIds = new Set(["275", "376", "706"]);
    const otherGeoms = allGeoms.filter((g) => {
      const id = getGeoId(g);
      return (
        !excludedIds.has(id) &&
        !isSomalilandGeom(g) &&
        Boolean(ARAB_COUNTRIES_MAP[id])
      );
    });

    const otherFeatures = otherGeoms.map((g) => {
      const id = getGeoId(g);
      return {
        ...feature(worldAtlas, g),
        isoId: id,
      };
    });

    const combinedFeatures = [
      ...otherFeatures,
      ...(mergedPalestine ? [mergedPalestine] : []),
      ...(mergedSomalia ? [mergedSomalia] : []),
    ];

    const projection = geoMercator().fitExtent(
      [
        [24, 30],
        [WIDTH - 24, HEIGHT - 30],
      ],
      { type: "FeatureCollection", features: combinedFeatures },
    );

    const generator = geoPath().projection(projection);

    const enriched = combinedFeatures.map((f) => {
      const info = ARAB_COUNTRIES_MAP[f.isoId];
      return {
        ...f,
        pathD: generator(f),
        labelPos: getLabelPosition(f, generator, info?.labelOffset),
      };
    });

    return {
      arabFeatures: enriched,
      pathGenerator: generator,
    };
  }, []);

  const maxMetricVal = useMemo(
    () => Math.max(...ARAB_COUNTRIES.map((c) => c[activeMetric] || 0), 1),
    [activeMetric],
  );

  const getCountryFill = (id) => {
    if (id === selectedId) return "#2563eb";
    const country = ARAB_COUNTRIES_MAP[id];
    const ratio = (country?.[activeMetric] || 0) / maxMetricVal;
    const lightness = Math.round(86 - ratio * 32);
    return `hsl(217, 68%, ${lightness}%)`;
  };

  const transformStyle = useMemo(() => {
    const selectedFeature = arabFeatures.find((f) => f.isoId === selectedId);
    if (!selectedFeature) {
      const tx = (WIDTH * (1 - manualScale)) / 2;
      const ty = (HEIGHT * (1 - manualScale)) / 2;
      return `translate(${tx}px, ${ty}px) scale(${manualScale})`;
    }

    const [[x0, y0], [x1, y1]] = pathGenerator.bounds(selectedFeature);
    const dx = Math.max(x1 - x0, 22);
    const dy = Math.max(y1 - y0, 22);
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;

    const fitScale = Math.min(
      8,
      Math.max(1.5, 0.52 / Math.max(dx / WIDTH, dy / HEIGHT)),
    );
    const finalScale = Math.min(10, Math.max(1, fitScale * manualScale));
    const tx = WIDTH / 2 - finalScale * cx;
    const ty = HEIGHT / 2 - finalScale * cy;

    return `translate(${tx}px, ${ty}px) scale(${finalScale})`;
  }, [arabFeatures, selectedId, pathGenerator, manualScale]);

  const handleMouseMove = (e) => {
    if (selectedId || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    let x = relX + 16;
    let y = relY + 16;

    if (x + POPUP_W > rect.width - 12) x = relX - POPUP_W - 16;
    if (y + POPUP_H > rect.height - 12) y = relY - POPUP_H - 16;

    x = Math.max(12, Math.min(x, rect.width - POPUP_W - 12));
    y = Math.max(56, Math.min(y, rect.height - POPUP_H - 12));

    setHoverPos({ x, y });
  };

  const handleCountryClick = (e, isoId) => {
    e.stopPropagation();
    setManualScale(1);
    setCopied(false);
    onSelectCountry(selectedId === isoId ? null : isoId);
  };

  const handleReset = () => {
    setManualScale(1);
    setCopied(false);
    onSelectCountry(null);
  };

  const handleShareLink = async (country) => {
    const url = new URL(window.location.href);
    url.searchParams.set("country", country.slug);
    const shareUrl = url.toString();

    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const temp = document.createElement("input");
      temp.value = shareUrl;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
    }

    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const filteredSearch = useMemo(() => {
    const q = searchTerm.trim();
    if (!q) return [];
    return ARAB_COUNTRIES.filter(
      (c) => c.name.includes(q) || c.capital.includes(q),
    );
  }, [searchTerm]);

  const popupCountry = selectedId
    ? ARAB_COUNTRIES_MAP[selectedId]
    : hoveredId
      ? ARAB_COUNTRIES_MAP[hoveredId]
      : null;

  const selectedFeature = arabFeatures.find((f) => f.isoId === selectedId);

  return (
    <Frame style={{ height: "100%", padding: "12px" }}>
      <MapWrapper ref={containerRef} onMouseMove={handleMouseMove}>
        <TopControls>
          <ZoomControls>
            <Button
              onClick={() => setManualScale((s) => Math.min(s + 0.35, 3))}
            >
              +
            </Button>
            <Button
              onClick={() => setManualScale((s) => Math.max(s - 0.35, 0.7))}
            >
              -
            </Button>
            <Button onClick={handleReset}>Reset</Button>
          </ZoomControls>

          <SearchBox>
            <SearchInput
              type="text"
              placeholder="Search countries or capitals..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {filteredSearch.length > 0 && (
              <SearchResults>
                {filteredSearch.map((c) => (
                  <SearchItem
                    key={c.id}
                    onClick={() => {
                      onSelectCountry(c.id);
                      setManualScale(1);
                      setSearchTerm("");
                    }}
                  >
                    <span>{c.flag}</span>
                    <span>{c.name}</span>
                  </SearchItem>
                ))}
              </SearchResults>
            )}
          </SearchBox>
        </TopControls>

        <MapSvg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          onClick={() => selectedId && handleReset()}
        >
          <defs>
            <filter
              id="arab-border-glow"
              x="-40%"
              y="-40%"
              width="180%"
              height="180%"
            >
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <ZoomGroup style={{ transform: transformStyle }}>
            {arabFeatures
              .filter((f) => f.isoId !== selectedId)
              .map((f) => (
                <CountryPath
                  key={f.isoId}
                  d={f.pathD}
                  $fill={getCountryFill(f.isoId)}
                  $isSelected={false}
                  style={{ opacity: selectedId ? 0.55 : 1 }}
                  onMouseEnter={() => !selectedId && setHoveredId(f.isoId)}
                  onMouseLeave={() => !selectedId && setHoveredId(null)}
                  onClick={(e) => handleCountryClick(e, f.isoId)}
                />
              ))}

            {arabFeatures
              .filter((f) => f.isoId !== selectedId)
              .map((f) => {
                const info = ARAB_COUNTRIES_MAP[f.isoId];
                if (!info) return null;
                return (
                  <CountryLabel
                    key={`label-${f.isoId}`}
                    x={f.labelPos[0]}
                    y={f.labelPos[1]}
                    $small={info.small}
                    style={{ opacity: selectedId ? 0.35 : 0.95 }}
                  >
                    {info.name}
                  </CountryLabel>
                );
              })}

            {selectedFeature && (
              <SelectedCountryGroup
                onClick={(e) => handleCountryClick(e, selectedId)}
              >
                <CountryPath
                  d={selectedFeature.pathD}
                  $fill="#2563eb"
                  $isSelected
                />
                <GlowBasePath d={selectedFeature.pathD} />
                <GlowTracePath d={selectedFeature.pathD} pathLength="100" />
                <CountryLabel
                  x={selectedFeature.labelPos[0]}
                  y={selectedFeature.labelPos[1]}
                  $small={ARAB_COUNTRIES_MAP[selectedId]?.small}
                  $isSelected
                >
                  {ARAB_COUNTRIES_MAP[selectedId]?.name}
                </CountryLabel>
              </SelectedCountryGroup>
            )}
          </ZoomGroup>
        </MapSvg>

        {popupCountry && (
          <PopupCard
            $isPinned={Boolean(selectedId)}
            style={
              selectedId
                ? undefined
                : { left: `${hoverPos.x}px`, top: `${hoverPos.y}px` }
            }
          >
            <PopupHeader>
              <CountryTitle>
                <span>{popupCountry.flag}</span>
                <span>{popupCountry.name}</span>
              </CountryTitle>
              <div
                style={{ display: "flex", alignItems: "center", gap: "6px" }}
              >
                {selectedId && <PinBadge>Pinned</PinBadge>}
                {selectedId && (
                  <CloseBtn onClick={handleReset} title="Deselect">
                    ×
                  </CloseBtn>
                )}
              </div>
            </PopupHeader>

            <StatRow>
              <span>Capital</span>
              <strong>{popupCountry.capital}</strong>
            </StatRow>
            <StatRow>
              <span>Currency</span>
              <strong>{popupCountry.currency}</strong>
            </StatRow>
            <StatRow>
              <span>Population</span>
              <strong>
                {formatMetricValue("population", popupCountry.population)}
              </strong>
            </StatRow>
            <StatRow>
              <span>Area</span>
              <strong>{formatMetricValue("area", popupCountry.area)}</strong>
            </StatRow>

            {selectedId && (
              <PopupFooter>
                <Button onClick={() => handleShareLink(popupCountry)}>
                  {copied ? "Copied ✓" : "Share link"}
                </Button>
                {onSendToCompare && (
                  <Button onClick={() => onSendToCompare(popupCountry.id)}>
                    Add to comparison
                  </Button>
                )}
              </PopupFooter>
            )}
          </PopupCard>
        )}
      </MapWrapper>
    </Frame>
  );
};

export default ArabMap;
