import styled from "styled-components";

export const Display = styled.div`
  font-size: clamp(3rem, 9vw, 6rem);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.06em;
`;

export const Controls = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
`;
