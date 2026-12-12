import { useEffect, useState } from "react";

import CountryComparison from "./CountryComparison";
import RegionalStatistics from "./RegionalStatistics";

import { Dashboard, DashboardSection } from "./styles";

function CountryDashboard({ countries, selectedId }) {
  const [firstId, setFirstId] = useState("012");
  const [secondId, setSecondId] = useState("818");

  useEffect(() => {
    if (selectedId) {
      setFirstId(selectedId);
    }
  }, [selectedId]);

  return (
    <Dashboard>
      <DashboardSection>
        <h2>Compare Countries</h2>

        <CountryComparison
          countries={countries}
          firstId={firstId}
          secondId={secondId}
          onFirstChange={setFirstId}
          onSecondChange={setSecondId}
        />
      </DashboardSection>

      <DashboardSection>
        {/* <h2>Regional Statistics</h2> */}

        <RegionalStatistics countries={countries} />

        {/* <p className="note">Population figures are approximate estimates.</p> */}
      </DashboardSection>
    </Dashboard>
  );
}

export default CountryDashboard;
