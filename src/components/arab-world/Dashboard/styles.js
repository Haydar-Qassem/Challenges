import styled from "styled-components";

export const Wrapper = styled.div`
  display: grid;
  gap: 18px;
`;

export const Selects = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
`;

export const Select = styled.select`
  width: 100%;
  padding: 9px;
  border: 1px solid #e5eae8;
  border-radius: 5px;
  background: white;
  color: #344a43;
  font-size: 12px;
  min-width: 0;
`;

export const Metric = styled.div`
  display: grid;
  gap: 12px;
`;

export const MetricTitle = styled.h4`
  font-size: 13px;
  font-weight: 600;
  color: #52635d;
`;

export const Values = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
`;

export const CountryValue = styled.div`
  display: grid;
  gap: 7px;

  span {
    font-size: 11px;
    color: #84908b;
  }

  strong {
    font-size: 13px;
    color: #344a43;
  }
`;

export const Bar = styled.div`
  width: 100%;
  height: 7px;
  background: #edf1ef;
  border-radius: 10px;
  overflow: hidden;

  div {
    height: 100%;
    width: ${({ $width }) => $width}%;
    background: ${({ $second }) => ($second ? "#a6b9b2" : "#398f83")};
    border-radius: inherit;
  }
`;

export const Dashboard = styled.aside`
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
`;

export const DashboardSection = styled.section`
  padding: 16px;
  border: 1px solid #e8ecea;
  border-radius: 8px;
  background: white;

  h2 {
    margin-bottom: 17px;
    color: #30433d;
    font-size: 15px;
    font-weight: 600;
  }

  .note {
    margin-top: 14px;
    color: #89958f;
    font-size: 10px;
  }
`;
