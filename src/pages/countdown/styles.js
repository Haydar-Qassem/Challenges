import styled from "styled-components";

export const Page = styled.main`
  padding: 32px;
  max-width: 800px;
  margin: auto;

  > p {
    color: var(--color-text-muted);
  }
`;

export const TimerSection = styled.section`
  margin-top: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
`;

export const Progress = styled.div`
  width: 100%;
  height: 5px;
  background: var(--color-border);
  border-radius: 10px;
  overflow: hidden;

  > div {
    height: 100%;
    background: var(--color-accent);
    transition: width 0.1s linear;
  }
`;

export const TimeInputs = styled.div`
  display: flex;
  gap: 16px;

  label {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  input {
    width: 80px;
    padding: 10px;
    font: inherit;
  }
`;

export const Presets = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
`;
