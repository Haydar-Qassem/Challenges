import world from "@cublya/world-atlas/countries-50m.json";

import { feature, merge } from "topojson-client";

import { countries } from "./countries";

const topologyCountries = world.objects.countries.geometries;

const palestineGeometry = topologyCountries.find(
  (country) => String(country.id).padStart(3, "0") === "275",
);

const israelGeometry = topologyCountries.find(
  (country) => String(country.id).padStart(3, "0") === "376",
);

const palestineFeature = {
  type: "Feature",
  id: "275",
  properties: {
    name: "Palestine",
  },
  geometry: merge(world, [palestineGeometry, israelGeometry]),
};

const includedIds = new Set(countries.map((country) => country.id));

const regularFeatures = feature(world, world.objects.countries).features.filter(
  (country) => {
    const id = String(country.id).padStart(3, "0");

    return includedIds.has(id) && id !== "275";
  },
);

export const arabWorldFeatures = {
  type: "FeatureCollection",
  features: [...regularFeatures, palestineFeature],
};
