import { nodes, paths } from "../../data/mapData";
import "./MapPaths.css";

// Split a cubic Bezier curve at t = 0.5
function splitBezier(p0, p1, p2, p3) {
  const midpoint = (a, b) => ({
    x: (a.x + b.x) / 2,
    y: (a.y + b.y) / 2,
  });

  const p01 = midpoint(p0, p1);
  const p12 = midpoint(p1, p2);
  const p23 = midpoint(p2, p3);

  const p012 = midpoint(p01, p12);
  const p123 = midpoint(p12, p23);

  const mid = midpoint(p012, p123);

  return {
    first: `M ${p0.x} ${p0.y}
            C ${p01.x} ${p01.y},
              ${p012.x} ${p012.y},
              ${mid.x} ${mid.y}`,

    second: `M ${mid.x} ${mid.y}
             C ${p123.x} ${p123.y},
               ${p23.x} ${p23.y},
               ${p3.x} ${p3.y}`,
  };
}

export default function MapPaths() {
  const nodeMap = new Map(nodes.map((node) => [node.id, node]));

  return (
    <svg
      className="map-paths"
      viewBox="0 0 1400 620"
      preserveAspectRatio="none"
    >
      {paths.map(([fromId, toId]) => {
        const from = nodeMap.get(fromId);
        const to = nodeMap.get(toId);

        if (!from || !to) return null;

        const dx = to.x - from.x;

        const p0 = { x: from.x, y: from.y };
        const p1 = {
          x: from.x + dx * 0.45,
          y: from.y,
        };
        const p2 = {
          x: to.x - dx * 0.45,
          y: to.y,
        };
        const p3 = { x: to.x, y: to.y };

        const isFromActive = from.status !== "locked";
        const isToLocked = to.status === "locked";

        // Transition between active and mystery nodes
        if (isFromActive && isToLocked) {
          const { first, second } = splitBezier(p0, p1, p2, p3);

          return (
            <g key={`${fromId}-${toId}`}>
              <path d={first} className="path-line path-active" />

              <path d={second} className="path-line path-locked" />
            </g>
          );
        }

        // Normal paths
        const isLocked = from.status === "locked" || to.status === "locked";

        const d = `
          M ${p0.x} ${p0.y}
          C ${p1.x} ${p1.y},
            ${p2.x} ${p2.y},
            ${p3.x} ${p3.y}
        `;

        return (
          <path
            key={`${fromId}-${toId}`}
            d={d}
            className={
              isLocked ? "path-line path-locked" : "path-line path-active"
            }
          />
        );
      })}
    </svg>
  );
}
