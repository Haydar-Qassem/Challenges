import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { countries } from "../data/arab-world/countries";

export default function useMapSelection() {
  const [searchParams] = useSearchParams();
  const sharedCountryId = searchParams.get("country");
  const validSharedCountryId = countries.some(
    (country) => country.id === sharedCountryId,
  )
    ? sharedCountryId
    : null;

  const [selectedId, setSelectedId] = useState(validSharedCountryId);

  useEffect(() => {
    setSelectedId(validSharedCountryId);
  }, [validSharedCountryId]);

  const selectCountry = (id) => {
    setSelectedId((current) => (current === id ? null : id));
  };

  const resetSelection = () => {
    setSelectedId(null);
  };

  return {
    selectedId,
    setSelectedId,
    selectCountry,
    resetSelection,
  };
}
