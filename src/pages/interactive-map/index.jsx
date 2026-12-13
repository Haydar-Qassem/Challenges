import { useEffect, useState } from "react";
import ArabMap from "../../components/arab-world/arab-map";
import CountriesRanking from "../../components/arab-world/countries-ranking";
import CountryCompare from "../../components/arab-world/country-compare";
import {
  ARAB_COUNTRIES_MAP,
  findCountryByParam,
} from "../../data/arab-world/countries";
import { PageContainer, MapColumn, SideColumn } from "./styles";

const getInitialCountryFromUrl = () => {
  const params = new URLSearchParams(window.location.search);
  const found = findCountryByParam(params.get("country"));
  return found ? found.id : null;
};

const InteractiveMapPage = () => {
  const [selectedId, setSelectedId] = useState(getInitialCountryFromUrl);
  const [activeMetric, setActiveMetric] = useState("population");
  const [compareFirst, setCompareFirst] = useState("760"); // سوريا
  const [compareSecond, setCompareSecond] = useState("818"); // مصر

  // مزامنة الدولة المحددة مع رابط الصفحة لتسهيل المشاركة
  useEffect(() => {
    const url = new URL(window.location.href);
    const country = selectedId ? ARAB_COUNTRIES_MAP[selectedId] : null;

    if (country) {
      url.searchParams.set("country", country.slug);
    } else {
      url.searchParams.delete("country");
    }

    window.history.replaceState({}, "", url.toString());
  }, [selectedId]);

  const handleSendToCompare = (countryId) => {
    if (countryId === compareFirst || countryId === compareSecond) return;
    setCompareSecond(compareFirst);
    setCompareFirst(countryId);
  };

  const handleSwapCompare = () => {
    setCompareFirst(compareSecond);
    setCompareSecond(compareFirst);
  };

  return (
    <PageContainer>
      <MapColumn>
        <ArabMap
          selectedId={selectedId}
          onSelectCountry={setSelectedId}
          activeMetric={activeMetric}
          onSendToCompare={handleSendToCompare}
        />
      </MapColumn>

      <SideColumn>
        <CountriesRanking
          activeMetric={activeMetric}
          onMetricChange={setActiveMetric}
          selectedId={selectedId}
          onSelectCountry={setSelectedId}
        />

        <CountryCompare
          firstId={compareFirst}
          secondId={compareSecond}
          onFirstChange={setCompareFirst}
          onSecondChange={setCompareSecond}
          onSwap={handleSwapCompare}
        />
      </SideColumn>
    </PageContainer>
  );
};

export default InteractiveMapPage;
