import styled, { css } from "styled-components";
import { devicesBreakpoints } from "../../../constants/Breakpoints";

const base = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background: transparent;
  color: var(--color-text);
  font-family: inherit;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  cursor: pointer;
  transition:
    transform 0.18s ease,
    background 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    opacity 0.2s ease,
    box-shadow 0.2s ease;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
  }

  &:active:not(:disabled) {
    transform: scale(0.97);
  }

  &:disabled {
    opacity: 0.32;
    cursor: not-allowed;
  }
`;

const variants = {
  primary: css`
    min-width: 132px;
    padding: 13px 22px;
    color: var(--color-bg);
    background: var(--color-accent);
    border-color: var(--color-accent);

    &:hover:not(:disabled) {
      background: var(--color-accent-soft);
      box-shadow: 0 10px 24px var(--color-accent-glow);
    }
  `,
  secondary: css`
    min-width: 112px;
    padding: 13px 22px;
    background: var(--color-bg-elevated);

    &:hover:not(:disabled) {
      border-color: var(--color-accent);
    }
  `,
  danger: css`
    min-width: 132px;
    padding: 13px 22px;
    color: var(--color-text);
    background: var(--color-danger);
    border-color: var(--color-danger);
  `,
  ghost: css`
    padding: 6px 12px;
    color: var(--color-text-muted);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.04em;

    &:hover:not(:disabled) {
      transform: none;
      color: var(--color-accent);
      border-color: var(--color-accent);
    }

    &:active:not(:disabled) {
      transform: none;
    }
  `,
};

export const ButtonStyles = styled.button`
  ${base}
  ${({ $variant }) => variants[$variant] || variants.secondary}

  @media ${devicesBreakpoints.pocket} {
    ${({ $variant }) =>
      $variant !== "ghost" &&
      css`
        min-width: ${$variant === "primary" || $variant === "danger"
          ? "108px"
          : "92px"};
        padding: 12px 16px;
      `}
  }
`;
