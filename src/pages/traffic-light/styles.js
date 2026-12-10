import styled from "styled-components";

export const TrafficLightStyles = styled.main`
  min-height: 100vh;
  background: #fff;
  color: #222;

  padding: 40px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
`;

export const Header = styled.header`
  text-align: center;

  span {
    font-size: 10px;
    letter-spacing: 2px;
    color: #999;
  }

  h1 {
    margin: 10px 0;
    font-weight: 700;
  }
`;

export const Subtitle = styled.p`
  margin: 0;
  color: #999;
  font-size: 13px;
`;

export const SimulationSection = styled.section`
  width: 100%;
  max-width: 560px;
`;
