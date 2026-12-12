import {
  Bar,
  CountryValue,
  Metric,
  MetricTitle,
  Select,
  Selects,
  Values,
  Wrapper,
} from "./styles";

function CountryComparison({
  countries,
  firstId,
  secondId,
  onFirstChange,
  onSecondChange,
}) {
  const first = countries.find((c) => c.id === firstId);
  const second = countries.find((c) => c.id === secondId);

  if (!first || !second) return null;

  const metrics = [
    {
      key: "population",
      label: "Population",
      format: (value) => `${value}M`,
    },
    {
      key: "area",
      label: "Area",
      format: (value) => `${value.toLocaleString("en-US")} km²`,
    },
  ];

  return (
    <Wrapper>
      <Selects>
        <Select value={firstId} onChange={(e) => onFirstChange(e.target.value)}>
          {countries.map((country) => (
            <option key={country.id} value={country.id}>
              {country.name}
            </option>
          ))}
        </Select>

        <Select
          value={secondId}
          onChange={(e) => onSecondChange(e.target.value)}
        >
          {countries.map((country) => (
            <option key={country.id} value={country.id}>
              {country.name}
            </option>
          ))}
        </Select>
      </Selects>

      {metrics.map((metric) => {
        const firstValue = first[metric.key];
        const secondValue = second[metric.key];
        const max = Math.max(firstValue, secondValue, 1);

        return (
          <Metric key={metric.key}>
            <MetricTitle>{metric.label}</MetricTitle>

            <Values>
              <CountryValue>
                <span>{first.name}</span>
                <strong>{metric.format(firstValue)}</strong>
                <Bar $width={(firstValue / max) * 100}>
                  <div />
                </Bar>
              </CountryValue>

              <CountryValue>
                <span>{second.name}</span>
                <strong>{metric.format(secondValue)}</strong>
                <Bar $width={(secondValue / max) * 100} $second>
                  <div />
                </Bar>
              </CountryValue>
            </Values>
          </Metric>
        );
      })}
    </Wrapper>
  );
}

export default CountryComparison;
