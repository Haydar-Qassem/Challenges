import styled from "styled-components";
import { devicesBreakpoints } from "../../constants/Breakpoints";
import Frame from "../common/frame";

export const DisplayWrapper = styled.section`
  text-align: center;

  .timer-status {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    margin-bottom: 24px;
    color: var(--color-text-muted);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.18em;
  }

  .status-indicator {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--color-text-muted);
    transition: background 0.3s ease;
  }

  .timer-value {
    color: var(--color-text);
    font-size: clamp(40px, 8vw, 76px);
    font-weight: 650;
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.04em;
    line-height: 1;
    white-space: nowrap;
    transition: color 0.3s ease, text-shadow 0.3s ease;
  }

  .timer-caption {
    margin-top: 16px;
    color: var(--color-text-muted);
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.16em;

    span {
      color: var(--color-accent);
    }
  }

  ${({ $isRunning }) =>
    $isRunning &&
    `
      .status-indicator {
        background: var(--color-accent);
        animation: live-pulse 1.6s ease-in-out infinite;
      }

      .timer-value {
        color: #fff6ea;
        text-shadow: 0 0 28px var(--color-accent-glow);
      }
    `}

  @keyframes live-pulse {
    0%,
    100% {
      box-shadow: 0 0 0 0 var(--color-accent-glow);
    }

    50% {
      box-shadow: 0 0 0 6px transparent;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    &,
    * {
      animation: none !important;
      transition: none !important;
    }
  }
`;

export const ControlsWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 44px;

  @media ${devicesBreakpoints.pocket} {
    gap: 8px;
    margin-top: 32px;
  }
`;

export const LapSection = styled(Frame).attrs({ as: "section" })`
  min-height: 52vh;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--color-border);
  background: var(--color-surface);

  .lap-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 20px;

    h2 {
      margin: 0;
      font-size: 16px;
      font-weight: 650;
    }
  }

  .empty-laps {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    flex: 1;
    padding: 48px 12px;
    color: var(--color-text-muted);
    font-size: 14px;
    text-align: center;

    span {
      font-size: 12px;
      opacity: 0.7;
    }
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
    margin-bottom: 18px;
  }

  .stat-card {
    border: 1px solid var(--color-border);
    background: var(--color-bg-elevated);

    small {
      display: block;
      margin-bottom: 6px;
      color: var(--color-text-muted);
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
    }

    p {
      margin: 0;
      font-size: 15px;
      font-weight: 650;
      font-variant-numeric: tabular-nums;
    }
  }

  .consistency {
    margin-bottom: 20px;
    color: var(--color-text-muted);
    font-size: 13px;

    strong {
      display: block;
      margin-bottom: 4px;
      color: var(--color-text);
      font-weight: 600;
    }
  }

  h3 {
    margin: 0 0 10px;
    color: var(--color-text-muted);
    font-size: 11px;
    font-weight: 650;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }

  .lap-table-wrap {
    overflow-x: auto;
  }

  table {
    width: 100%;
    border-collapse: collapse;
  }

  th,
  td {
    padding: 12px 8px;
    text-align: left;
    font-variant-numeric: tabular-nums;
  }

  th {
    color: var(--color-text-muted);
    font-size: 10px;
    font-weight: 650;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    border-bottom: 1px solid var(--color-border);
  }

  td {
    font-size: 13px;
    border-bottom: 1px solid var(--color-border);
  }

  tr.is-fastest td {
    color: var(--color-success);
  }

  tr.is-slowest td {
    color: var(--color-danger);
  }

  .split-track {
    width: 100%;
    height: 3px;
    margin-top: 6px;
    border-radius: 99px;
    background: var(--color-border);
    overflow: hidden;
  }

  .split-fill {
    height: 100%;
    border-radius: inherit;
    background: var(--color-accent);
    opacity: 0.75;
  }

  .is-faster {
    color: var(--color-success);
  }

  .is-slower {
    color: var(--color-danger);
  }

  .delete-lap {
    width: 28px;
    height: 28px;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: var(--color-text-muted);
    font-size: 18px;
    line-height: 1;
    cursor: pointer;
    transition: color 0.2s ease, background 0.2s ease;

    &:hover {
      color: var(--color-danger);
      background: rgba(220, 85, 85, 0.12);
    }
  }

  @media ${devicesBreakpoints.pocket} {
    .stat-card p {
      font-size: 13px;
    }

    th,
    td {
      padding: 10px 6px;
    }
  }
`;
