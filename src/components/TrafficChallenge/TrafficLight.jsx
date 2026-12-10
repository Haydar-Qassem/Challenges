import styled from "styled-components";

const COLORS = {
  red: "#ef4444",
  yellow: "#facc15",
  green: "#22c55e",
};

const LightHousing = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 7px;

  padding: 10px 9px;
  width: 48px;

  background: #252525;
  border-radius: 24px;

  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.15);
`;

const Light = styled.div`
  width: 29px;
  aspect-ratio: 1;
  border-radius: 50%;

  background: ${({ $color, $active }) => ($active ? COLORS[$color] : "#555")};

  opacity: ${({ $active }) => ($active ? 1 : 0.35)};

  box-shadow: ${({ $color, $active }) =>
    $active
      ? `0 0 12px ${COLORS[$color]}, 0 0 25px ${COLORS[$color]}55`
      : "none"};

  transition:
    background 0.3s,
    box-shadow 0.3s,
    opacity 0.3s;
`;

export default function TrafficLight({ state, direction }) {
  const lights = ["red", "yellow", "green"];

  return (
    <LightHousing $direction={direction}>
      {lights.map((color) => (
        <Light key={color} $color={color} $active={state === color} />
      ))}
    </LightHousing>
  );
}
