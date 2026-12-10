import styled, { css } from "styled-components";
import { devicesBreakpoints } from "../../../constants/Breakpoints";

const Frame = styled.div`
  padding: 24px;
  border-radius: 20px;

  @media ${devicesBreakpoints.pocket} {
    padding: 18px 14px;
  }

  ${({ $size }) =>
    $size === "sm" &&
    css`
      padding: 12px 14px;
      border-radius: 12px;
    `}
`;

export default Frame;
