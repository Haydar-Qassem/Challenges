import "./WorldMap.css";

export default function WorldMap({ children }) {
  return (
    <div className="map-viewport">
      <div className="world-map">{children}</div>
    </div>
  );
}
