import world from "@cublya/world-atlas/countries-50m.json";

import { feature, merge } from "topojson-client";

const countryObject = world.objects.countries;
const geometries = countryObject.geometries;

const getGeometry = (id) =>
  geometries.find((item) => String(item.id).padStart(3, "0") === id);

// Countries included in the map
const countryIds = [
  "012", // Algeria
  "048", // Bahrain
  "262", // Djibouti
  "818", // Egypt
  "368", // Iraq
  "400", // Jordan
  "414", // Kuwait
  "422", // Lebanon
  "434", // Libya
  "478", // Mauritania
  "504", // Morocco
  "512", // Oman
  "634", // Qatar
  "682", // Saudi Arabia
  "706", // Somalia
  "729", // Sudan
  "760", // Syria
  "788", // Tunisia
  "784", // United Arab Emirates
  "887", // Yemen
];

// Merge Israel and Palestine into one geographic feature
const israel = getGeometry("376");
const palestine = getGeometry("275");

if (!israel || !palestine) {
  throw new Error("Could not find Israel or Palestine geometry.");
}

const mergedPalestineGeometry = merge(world, [israel, palestine]);

const palestineFeature = {
  type: "Feature",
  id: "275",
  properties: {
    name: "Palestine",
  },
  geometry: mergedPalestineGeometry,
};

// Extract the remaining countries
const selectedGeometries = geometries.filter((item) => {
  const id = String(item.id).padStart(3, "0");

  return countryIds.includes(id);
});

const remainingCountries = feature(world, {
  type: "GeometryCollection",
  geometries: selectedGeometries,
}).features;

// Final collection
export const arabCountries = [...remainingCountries, palestineFeature];
