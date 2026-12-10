import { formatTime } from "../../helpers/time";
import { DisplayWrapper } from "./styles";

export default function StopwatchDisplay({ elapsedMs, isRunning }) {
  const status = isRunning
    ? "STOPWATCH RUNNING"
    : elapsedMs > 0
      ? "STOPWATCH PAUSED"
      : "READY TO START";

  return (
    <DisplayWrapper $isRunning={isRunning}>
      <div className="timer-status">
        <span className="status-indicator" />
        {status}
      </div>

      <div className="timer-value">{formatTime(elapsedMs)}</div>
    </DisplayWrapper>
  );
}
