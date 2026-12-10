import styled, { css } from "styled-components";

export const IntersectionWrapper = styled.div`
  width: 100%;
  max-width: 560px;
  aspect-ratio: 1;
  position: relative;
  margin: 0 auto;
  background: #f4f5f7;
  overflow: hidden;
`;

export const RoadSurface = styled.div`
  position: absolute;
  z-index: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #dfe2e7;

  ${({ $direction }) => {
    switch ($direction) {
      case "north":
        return css`
          top: 0;
          left: 33%;
          width: 34%;
          height: 33%;
        `;
      case "south":
        return css`
          bottom: 0;
          left: 33%;
          width: 34%;
          height: 33%;
        `;
      case "west":
        return css`
          left: 0;
          top: 33%;
          width: 33%;
          height: 34%;
        `;
      case "east":
        return css`
          right: 0;
          top: 33%;
          width: 33%;
          height: 34%;
        `;
      default:
        return "";
    }
  }}
`;

export const IntersectionCenter = styled.div`
  position: absolute;
  z-index: 1;
  top: 33%;
  left: 33%;
  width: 34%;
  height: 34%;
  background: #dfe2e7;
`;

export const DirectionUnit = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  ${({ $direction }) => {
    switch ($direction) {
      case "north":
        return css`
          flex-direction: column;
        `;
      case "south":
        return css`
          flex-direction: column-reverse;
        `;
      case "west":
        return css`
          flex-direction: row;
        `;
      case "east":
        return css`
          flex-direction: row-reverse;
        `;
      default:
        return "";
    }
  }}
`;

export const ControlsWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;

  .timer {
    font-size: 32px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    color: #222;
  }

  .buttons {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 8px;
  }
`;

export const StatusText = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  max-width: 320px;

  font-size: 11px;
  letter-spacing: 1px;
  color: #888;
`;

export const ControlButton = styled.button`
  border: 1px solid ${({ $secondary }) => ($secondary ? "#e5e5e5" : "#222")};

  background: ${({ $secondary }) => ($secondary ? "#fff" : "#222")};

  color: ${({ $secondary }) => ($secondary ? "#555" : "#fff")};

  padding: 10px 15px;
  border-radius: 8px;
  font-size: 12px;
  cursor: pointer;

  transition: 0.2s;

  &:hover:not(:disabled) {
    opacity: 0.75;
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }
`;
