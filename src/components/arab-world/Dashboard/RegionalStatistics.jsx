import styled from "styled-components";

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
`;

const Card = styled.div`
  padding: 13px;
  border: 1px solid #edf0ee;
  border-radius: 7px;

  span {
    display: block;
    color: #84908b;
    font-size: 11px;
    margin-bottom: 8px;
  }

  strong {
    display: block;
    color: #344a43;
    font-size: 17px;
    font-weight: 600;
  }
`;

function RegionalStatistics({ countries }) {
  const totalPopulation = countries.reduce(
    (sum, country) => sum + country.population,
    0,
  );

  const largestPopulation = [...countries].sort(
    (a, b) => b.population - a.population,
  )[0];

  const largestArea = [...countries].sort((a, b) => b.area - a.area)[0];

  const stats = [
    {
      label: "Countries",
      value: countries.length,
    },
    {
      label: "Total Population",
      value: `${totalPopulation.toFixed(1)}M`,
    },
    {
      label: "Largest Population",
      value: largestPopulation.name,
    },
    {
      label: "Largest Area",
      value: largestArea.name,
    },
  ];

  return (
    <Grid>
      {stats.map((stat) => (
        <Card key={stat.label}>
          <span>{stat.label}</span>
          <strong>{stat.value}</strong>
        </Card>
      ))}
    </Grid>
  );
}

export default RegionalStatistics;
