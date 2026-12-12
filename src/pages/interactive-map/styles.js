import styled from "styled-components";

export const MapLayout = styled.main`
  display: grid;
  grid-template-columns: minmax(0, 1.7fr) minmax(290px, 1fr);
  gap: 20px;
  width: 100%;
  align-items: start;

  @media (max-width: 850px) {
    grid-template-columns: 1fr;
  }
`;

export const MapPanel = styled.section`
  min-width: 0;
`;

export const MapHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 15px;

  h2 {
    color: #30433d;
    font-size: 18px;
    font-weight: 600;
  }

  span {
    display: block;
    margin-top: 5px;
    color: #89958f;
    font-size: 12px;
  }
`;

export const MapViewport = styled.div`
  position: relative;
  width: 100%;
  height: 520px;
  overflow: hidden;
  border: 1px solid #e5eae8;
  border-radius: 8px;
  background: #fff;

  @media (max-width: 600px) {
    height: 420px;
  }
`;

export const MapSvg = styled.svg`
  display: block;
  width: 100%;
  height: 100%;

  .map-world {
    transition: opacity 250ms ease;
  }

  .map-world.isolated .country-group:not(:has(.selected)) {
    opacity: 0.18;
  }

  .country-group {
    cursor: pointer;
    transition: opacity 250ms ease;
  }

  .country-shape {
    fill: #e9eeec;
    stroke: #fff;
    stroke-width: 0.8px;
    vector-effect: non-scaling-stroke;
    transition: fill 180ms ease;

    transform-box: fill-box;
    transform-origin: center;
  }

  .country-group:hover .country-shape {
    fill: #cbded8;
  }

  .country-shape.selected {
    fill: #b7d6cf;
    animation: countryBeat 5s ease-in-out infinite;
  }

  .country-label {
    fill: #53645e;
    font-size: 11px;
    text-anchor: middle;
    dominant-baseline: middle;
    pointer-events: none;
    user-select: none;
  }

  @keyframes countryBeat {
    0%,
    100% {
      transform: scale(1);
    }

    50% {
      transform: scale(1.035);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .country-shape.selected {
      animation: none;
    }
  }
`;

export const ResetButton = styled.button`
  padding: 8px 12px;
  border: 1px solid #e2e9e6;
  border-radius: 5px;
  background: white;
  color: #52645c;
  font-size: 12px;
  cursor: pointer;

  &:hover {
    background: #f5f8f6;
  }
`;

