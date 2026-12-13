import styled, { keyframes, css } from "styled-components";

const breathe = keyframes`
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.045);
  }
`;

const traceGlow = keyframes`
  from {
    stroke-dashoffset: 100;
  }
  to {
    stroke-dashoffset: 0;
  }
`;

export const MapWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 520px;
  overflow: hidden;
  border-radius: 12px;
  background: radial-gradient(circle at 50% 45%, #f8fafc 0%, #eef2f7 100%);
  user-select: none;
`;

export const TopControls = styled.div`
  position: absolute;
  top: 14px;
  left: 14px;
  right: 14px;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
  pointer-events: none;

  & > * {
    pointer-events: auto;
  }
`;

export const SearchBox = styled.div`
  position: relative;
  width: 220px;
  direction: ltr;
`;

export const SearchInput = styled.input`
  width: 100%;
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid rgba(15, 23, 42, 0.12);
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(8px);
  font-size: 13px;
  color: #0f172a;
  outline: none;
  transition: border-color 0.2s;

  &:focus {
    border-color: var(--primary-color, #2563eb);
  }
`;

export const SearchResults = styled.ul`
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  max-height: 200px;
  overflow-y: auto;
  margin: 0;
  padding: 4px;
  list-style: none;
  background: #ffffff;
  border-radius: 10px;
  border: 1px solid rgba(15, 23, 42, 0.1);
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.08);
`;

export const SearchItem = styled.li`
  padding: 7px 10px;
  border-radius: 7px;
  font-size: 13px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  color: #1e293b;

  &:hover {
    background: #f1f5f9;
  }
`;

export const ZoomControls = styled.div`
  display: flex;
  gap: 6px;
`;

export const MapSvg = styled.svg`
  width: 100%;
  height: 100%;
  display: block;
  cursor: grab;
`;

export const ZoomGroup = styled.g`
  transform-origin: 0 0;
  transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
`;

export const CountryPath = styled.path`
  fill: ${({ $fill }) => $fill || "#cbd5e1"};
  stroke: #ffffff;
  stroke-width: 0.75;
  vector-effect: non-scaling-stroke;
  cursor: pointer;
  transition:
    fill 0.25s ease,
    opacity 0.25s ease;

  &:hover {
    fill: ${({ $isSelected }) =>
      $isSelected ? "#2563eb" : "var(--primary-color, #3b82f6)"};
  }
`;

export const CountryLabel = styled.text`
  font-size: ${({ $small }) => ($small ? "5.5px" : "8.5px")};
  font-weight: 700;
  fill: ${({ $isSelected }) => ($isSelected ? "#ffffff" : "#0f172a")};
  text-anchor: middle;
  dominant-baseline: central;
  paint-order: stroke;
  stroke: ${({ $isSelected }) =>
    $isSelected ? "rgba(15, 23, 42, 0.55)" : "rgba(255, 255, 255, 0.85)"};
  stroke-width: ${({ $small }) => ($small ? "1.6px" : "2.2px")};
  stroke-linejoin: round;
  pointer-events: none;
  transition: opacity 0.25s ease;
`;

export const SelectedCountryGroup = styled.g`
  transform-box: fill-box;
  transform-origin: center;
  animation: ${breathe} 2.6s ease-in-out infinite;
`;

export const GlowBasePath = styled.path`
  fill: none;
  stroke: rgba(56, 189, 248, 0.45);
  stroke-width: 3.2;
  vector-effect: non-scaling-stroke;
  pointer-events: none;
`;

export const GlowTracePath = styled.path`
  fill: none;
  stroke: #38bdf8;
  stroke-width: 2.6;
  stroke-linecap: round;
  stroke-dasharray: 28 72;
  vector-effect: non-scaling-stroke;
  filter: url(#arab-border-glow);
  pointer-events: none;
  animation: ${traceGlow} 2.4s linear infinite;
`;

export const PopupCard = styled.div`
  position: absolute;
  z-index: 20;
  width: 250px;
  padding: 14px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(10px);
  border: 1px solid
    ${({ $isPinned }) =>
      $isPinned ? "rgba(37, 99, 235, 0.35)" : "rgba(15, 23, 42, 0.08)"};
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.12);
  direction: ltr;
  transition: opacity 0.2s ease;

  ${({ $isPinned }) =>
    $isPinned
      ? css`
          left: 16px;
          bottom: 16px;
          pointer-events: auto;
        `
      : css`
          pointer-events: none;
        `}
`;

export const PopupHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid #f1f5f9;
`;

export const CountryTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  font-size: 15px;
  color: #0f172a;
`;

export const PinBadge = styled.span`
  font-size: 11px;
  padding: 2px 7px;
  border-radius: 999px;
  background: #eff6ff;
  color: #2563eb;
  font-weight: 600;
`;

export const CloseBtn = styled.button`
  border: none;
  background: #f1f5f9;
  color: #475569;
  width: 24px;
  height: 24px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  line-height: 1;

  &:hover {
    background: #e2e8f0;
    color: #0f172a;
  }
`;

export const StatRow = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 12.5px;
  padding: 3.5px 0;
  color: #475569;

  strong {
    color: #0f172a;
    font-weight: 600;
  }
`;

export const PopupFooter = styled.div`
  margin-top: 10px;
  padding-top: 8px;
  border-top: 1px solid #f1f5f9;
  display: flex;
  justify-content: space-between;
  gap: 8px;
`;
