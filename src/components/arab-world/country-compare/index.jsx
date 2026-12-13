import React from "react";
import styled from "styled-components";
import Frame from "../../common/frame";
import Button from "../../common/button";
import {
  ARAB_COUNTRIES,
  ARAB_COUNTRIES_MAP,
  METRICS,
  formatMetricValue,
} from "../../../data/arab-world/countries";

const Panel = styled.div`
  direction: ltr;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Title = styled.h3`
  margin: 0;
  font-size: 15px;
  font-weight: 700;
  color: #0f172a;
`;

const Selectors = styled.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 8px;
`;

const Select = styled.select`
  width: 100%;
  padding: 8px 10px;
  border-radius: 9px;
  border: 1px solid #e2e8f0;
  background: #f8fafc;
  font-size: 13px;
  color: #0f172a;
  outline: none;

  &:focus {
    border-color: #2563eb;
  }
`;

const MetricBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

const MetricValues = styled.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  font-size: 12.5px;
  color: #334155;
`;

const Val = styled.span`
  font-weight: ${({ $win }) => ($win ? "700" : "500")};
  color: ${({ $win }) => ($win ? "#2563eb" : "#475569")};
  text-align: ${({ $align }) => $align};
`;

const SplitBar = styled.div`
  display: flex;
  height: 7px;
  border-radius: 999px;
  overflow: hidden;
  background: #e2e8f0;
  gap: 2px;
`;

const FirstSegment = styled.div`
  width: ${({ $w }) => `${$w}%`};
  background: #2563eb;
  transition: width 0.35s ease;
`;

const SecondSegment = styled.div`
  width: ${({ $w }) => `${$w}%`};
  background: #0ea5e9;
  transition: width 0.35s ease;
`;

const MetaGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid #f1f5f9;
  font-size: 12px;
  color: #475569;
`;

const CountryCompare = ({
  firstId,
  secondId,
  onFirstChange,
  onSecondChange,
  onSwap,
}) => {
  const first = ARAB_COUNTRIES_MAP[firstId];
  const second = ARAB_COUNTRIES_MAP[secondId];

  return (
    <Frame style={{ padding: "16px" }}>
      <Panel>
        <HeaderRow>
          <Title>Compare Countries</Title>
          <Button onClick={onSwap}>Swap ⇄</Button>
        </HeaderRow>

        <Selectors>
          <Select
            value={firstId}
            onChange={(e) => onFirstChange(e.target.value)}
          >
            {ARAB_COUNTRIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.flag} {c.name}
              </option>
            ))}
          </Select>

          <span style={{ fontSize: "12px", color: "#94a3b8", fontWeight: 700 }}>
            VS
          </span>

          <Select
            value={secondId}
            onChange={(e) => onSecondChange(e.target.value)}
          >
            {ARAB_COUNTRIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.flag} {c.name}
              </option>
            ))}
          </Select>
        </Selectors>

        {first && second && (
          <>
            {METRICS.map((m) => {
              const v1 = first[m.key];
              const v2 = second[m.key];
              const total = v1 + v2 || 1;
              const p1 = (v1 / total) * 100;
              const p2 = (v2 / total) * 100;

              return (
                <MetricBlock key={m.key}>
                  <MetricValues>
                    <Val $win={v1 > v2} $align="left">
                      {formatMetricValue(m.key, v1)}
                    </Val>
                    <span style={{ fontSize: "11.5px", color: "#94a3b8" }}>
                      {m.label}
                    </span>
                    <Val $win={v2 > v1} $align="right">
                      {formatMetricValue(m.key, v2)}
                    </Val>
                  </MetricValues>
                  <SplitBar>
                    <FirstSegment $w={p1} />
                    <SecondSegment $w={p2} />
                  </SplitBar>
                </MetricBlock>
              );
            })}

            <MetaGrid>
              <div>
                Capital: <strong>{first.capital}</strong> · {first.currency}
              </div>
              <div style={{ textAlign: "right" }}>
                Capital: <strong>{second.capital}</strong> · {second.currency}
              </div>
            </MetaGrid>
          </>
        )}
      </Panel>
    </Frame>
  );
};

export default CountryCompare;
