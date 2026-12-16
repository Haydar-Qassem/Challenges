import styled from "styled-components";

export const PageWrapper = styled.main`
  width: min(100% - 32px, 1000px);
  margin: 0 auto;
  padding: 40px 0;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
`;

export const Header = styled.header`
  text-align: center;

  h1 {
    margin: 0 0 8px;
    font-size: 28px;
  }

  p {
    margin: 0;
    color: #777;
  }
`;

export const Stage = styled.section`
  width: 100%;
  min-height: 360px;
  padding: 25px;

  display: flex;
  align-items: center;
  justify-content: center;

  background: white;
  border-radius: 12px;
  overflow: hidden;
`;

export const Characters = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  gap: 20px;

  @media (max-width: 500px) {
    gap: 0;

    .character {
      transform: scale(0.75);
      margin: -20px;
    }
  }
`;
