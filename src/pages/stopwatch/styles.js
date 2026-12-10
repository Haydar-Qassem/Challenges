import styled from "styled-components";
import { devicesBreakpoints } from "../../constants/Breakpoints";

export const Page = styled.main`
  min-height: 100vh;
  padding: 48px 0 64px;
  color: var(--color-text);
  background:
    radial-gradient(
      ellipse at 50% 18%,
      var(--color-accent-glow),
      transparent 48%
    ),
    var(--color-bg);

  @media ${devicesBreakpoints.pocket} {
    padding: 28px 0 48px;
  }
`;

export const Container = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  align-items: start;
  gap: 48px;

  @media ${devicesBreakpoints.portable} {
    grid-template-columns: 1fr;
    gap: 32px;
  }
`;

export const Main = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 16px 24px;

  .keyboard-hints {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 18px 24px;
    margin-top: 36px;
    color: var(--color-text-muted);
    font-size: 12px;
    letter-spacing: 0.02em;

    span {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    kbd {
      padding: 3px 7px;
      border: 1px solid var(--color-border);
      border-radius: 6px;
      background: var(--color-bg-elevated);
      color: var(--color-text);
      font-family: inherit;
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.08em;
    }
  }

  @media ${devicesBreakpoints.pocket} {
    padding: 24px 0 8px;

    .keyboard-hints {
      gap: 12px 16px;
      margin-top: 28px;
    }
  }
`;
