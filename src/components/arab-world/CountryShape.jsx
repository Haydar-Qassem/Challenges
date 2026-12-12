function CountryShape({ country, selected, onHover, onLeave, onSelect }) {
  return (
    <g
      className="country-group"
      onPointerEnter={() => onHover(country.id)}
      onPointerLeave={onLeave}
      onClick={() => onSelect(country.id)}
      role="button"
      aria-label={country.name}
    >
      <path
        d={country.path}
        data-country-id={country.id}
        className={`country-shape ${selected ? "selected" : ""}`}
      />

      <text
        x={country.centroid[0]}
        y={country.centroid[1]}
        className="country-label"
      >
        {country.name}
      </text>
    </g>
  );
}

export default CountryShape;
