import styled from "styled-components";
import { devicesBreakpoints } from "../../constants/Breakpoints";

export const PageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  background-color: var(--color-bg-gray);
  padding-bottom: 60px;

  @media ${devicesBreakpoints.pocket} {
    padding-bottom: 40px;
  }
`;
