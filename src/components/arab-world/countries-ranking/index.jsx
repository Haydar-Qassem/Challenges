import React, { useMemo } from "react";
import styled from "styled-components";
import Frame from "../../common/frame";
import {
  ARAB_COUNTRIES,
  METRICS,
  formatMetricValue,
} from "../../../data/arab-world/countries";

const Panel = styled.div`
  direction: ltr;
  display: flex;
  flex-direction: column;
  gap: 12px;
  height: 100%;
`;

const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
`;

const Title = styled.h3`
  margin: 0;
  font-size: 15px;
  font-weight: 700;
  color: #0f172a;
`;

const MetricTabs = styled.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`;

const Tab = styled.button`
  border: 1px solid ${({ $active }) => ($active ? "#2563eb" : "#e2e8f0")};
  background: ${({ $active }) => ($active ? "#2563eb" : "#ffffff")};
  color: ${({ $active }) => ($active ? "#ffffff" : "#475569")};
  padding: 5px 10px;
  border-radius: 8px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: #2563eb;
  }
`;

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  overflow-y: auto;
  max-height: 280px;
  padding-left: 4px;
`;

const Row = styled.div`
  padding: 8px 10px;
  border-radius: 9px;
  cursor: pointer;
  background: ${({ $selected }) => ($selected ? "#eff6ff" : "#f8fafc")};
  border: 1px solid
    ${({ $selected }) => ($selected ? "#93c5fd" : "transparent")};
  transition: background 0.2s;

  &:hover {
    background: #eff6ff;
  }
`;

const RowTop = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  margin-bottom: 5px;
  color: #1e293b;
`;

const BarTrack = styled.div`
  width: 100%;
  height: 6px;
  border-radius: 999px;
  background: #e2e8f0;
  overflow: hidden;
`;

const BarFill = styled.div`
  height: 100%;
  width: ${({ $percent }) => `${$percent}%`};
  background: ${({ $selected }) => ($selected ? "#2563eb" : "#60a5fa")};
  border-radius: 999px;
  transition: width 0.35s ease;
`;

const CountriesRanking = ({
  activeMetric,
  onMetricChange,
  selectedId,
  onSelectCountry,
}) => {
  const sorted = useMemo(() => {
    return [...ARAB_COUNTRIES].sort(
      (a, b) => b[activeMetric] - a[activeMetric],
    );
  }, [activeMetric]);

  const maxVal = sorted[0]?.[activeMetric] || 1;

  return (
    <Frame style={{ padding: "16px" }}>
      <Panel>
        <HeaderRow>
          <Title>Arab Countries Ranking</Title>
          <MetricTabs>
            {METRICS.map((m) => (
              <Tab
                key={m.key}
                $active={activeMetric === m.key}
                onClick={() => onMetricChange(m.key)}
              >
                {m.label}
              </Tab>
            ))}
          </MetricTabs>
        </HeaderRow>

        <List>
          {sorted.map((country, idx) => {
            const percent = Math.max(3, (country[activeMetric] / maxVal) * 100);
            const isSelected = country.id === selectedId;
            return (
              <Row
                key={country.id}
                $selected={isSelected}
                onClick={() => onSelectCountry(country.id)}
              >
                <RowTop>
                  <span>
                    {idx + 1}. {country.flag} {country.name}
                  </span>
                  <strong>
                    {formatMetricValue(activeMetric, country[activeMetric])}
                  </strong>
                </RowTop>
                <BarTrack>
                  <BarFill $percent={percent} $selected={isSelected} />
                </BarTrack>
              </Row>
            );
          })}
        </List>
      </Panel>
    </Frame>
  );
};

export default CountriesRanking;
