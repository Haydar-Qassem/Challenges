import styled from "styled-components";

export const Page = styled.main`
  max-width: 800px;
  margin: auto;
  padding: 32px;
`;

export const TimerSection = styled.section`
  margin: 40px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
`;

export const PhaseButtons = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
`;

export const Settings = styled.section`
  margin: 32px 0;
  padding: 20px;
  border: 1px solid var(--color-border);
  border-radius: 10px;

  label {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 14px 0;
  }

  input {
    width: 65px;
    padding: 8px;
    font: inherit;
  }
`;
