import { useMemo } from "react";
import { formatTime } from "../../helpers/time";
import { LapSection } from "./styles";
import { exportLapsToCsv } from "../../helpers/exportLaps";
import Frame from "../common/frame";
import Button from "../common/button";

function LapList({ laps, onDelete }) {
  const analytics = useMemo(() => {
    if (laps.length === 0) return null;

    const times = laps.map((lap) => lap.splitMs);

    const fastest = Math.min(...times);
    const slowest = Math.max(...times);
    const average = times.reduce((sum, time) => sum + time, 0) / times.length;

    const variance =
      times.reduce((sum, time) => sum + (time - average) ** 2, 0) /
      times.length;

    const standardDeviation = Math.sqrt(variance);
    const consistency = average > 0 ? (standardDeviation / average) * 100 : 0;

    const maxLap = slowest;

    let consistencyLabel = "Not enough data";

    if (laps.length >= 2) {
      if (consistency < 5) {
        consistencyLabel = "Remarkably consistent";
      } else if (consistency < 15) {
        consistencyLabel = "Moderately consistent";
      } else {
        consistencyLabel = "Performance varied significantly";
      }
    }

    return {
      fastest,
      slowest,
      average,
      maxLap,
      consistency,
      consistencyLabel,
    };
  }, [laps]);

  const lapsWithDifference = useMemo(() => {
    return laps.map((lap, index) => {
      const previousLap = laps[index - 1];

      return {
        ...lap,
        differenceMs: previousLap ? lap.splitMs - previousLap.splitMs : null,
      };
    });
  }, [laps]);

  if (laps.length === 0) {
    return (
      <LapSection>
        <div className="lap-header">
          <h2>Laps</h2>
        </div>
        <div className="empty-laps">
          <p>No laps recorded yet.</p>
          <span>Press L while the timer is running</span>
        </div>
      </LapSection>
    );
  }

  return (
    <LapSection>
      <div className="lap-header">
        <h2>Lap Analytics</h2>
        <Button
          variant="ghost"
          onClick={() => exportLapsToCsv(laps)}
          disabled={laps.length === 0}
        >
          Export CSV
        </Button>
      </div>

      <div className="stats-grid">
        <Frame $size="sm" className="stat-card">
          <small>Fastest</small>
          <p>{formatTime(analytics.fastest)}</p>
        </Frame>

        <Frame $size="sm" className="stat-card">
          <small>Slowest</small>
          <p>{formatTime(analytics.slowest)}</p>
        </Frame>

        <Frame $size="sm" className="stat-card">
          <small>Average</small>
          <p>{formatTime(analytics.average)}</p>
        </Frame>

        <Frame $size="sm" className="stat-card">
          <small>Total Laps</small>
          <p>{laps.length}</p>
        </Frame>
      </div>

      <div className="consistency">
        <strong>{analytics.consistencyLabel}</strong>
        {laps.length >= 2 && (
          <p>Variation: {analytics.consistency.toFixed(2)}%</p>
        )}
      </div>

      <h3>Lap Details</h3>

      <div className="lap-table-wrap">
        <table>
          <thead>
            <tr>
              <th>Lap</th>
              <th>Split</th>
              <th>Difference</th>
              <th>Total</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {[...lapsWithDifference].reverse().map((lap) => {
              const isFastest =
                laps.length > 1 && lap.splitMs === analytics.fastest;

              const isSlowest =
                laps.length > 1 && lap.splitMs === analytics.slowest;

              const barWidth =
                analytics.maxLap > 0
                  ? (lap.splitMs / analytics.maxLap) * 100
                  : 0;

              const rowClass = isFastest
                ? "is-fastest"
                : isSlowest
                  ? "is-slowest"
                  : "";

              const differenceClass =
                lap.differenceMs == null
                  ? ""
                  : lap.differenceMs < 0
                    ? "is-faster"
                    : lap.differenceMs > 0
                      ? "is-slower"
                      : "";

              return (
                <tr key={lap.id} className={rowClass}>
                  <td>{lap.number}</td>

                  <td>
                    {formatTime(lap.splitMs)}
                    <div className="split-track">
                      <div
                        className="split-fill"
                        style={{ width: `${barWidth}%` }}
                      />
                    </div>
                  </td>

                  <td>
                    {lap.differenceMs === null ? (
                      "—"
                    ) : (
                      <span className={differenceClass}>
                        {lap.differenceMs > 0 ? "+" : ""}
                        {lap.differenceMs < 0 ? "−" : ""}
                        {formatTime(Math.abs(lap.differenceMs))}
                      </span>
                    )}
                  </td>

                  <td>{formatTime(lap.totalMs)}</td>

                  <td>
                    <button
                      type="button"
                      className="delete-lap"
                      onClick={() => onDelete(lap.id)}
                      aria-label={`Delete lap ${lap.number}`}
                      title="Delete lap"
                    >
                      ×
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </LapSection>
  );
}

export default LapList;
