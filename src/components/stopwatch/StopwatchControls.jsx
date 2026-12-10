import { ControlsWrapper } from "./styles";
import Button from "../common/button";

export default function StopwatchControls({
  isRunning,
  elapsedMs,
  lapsCount,
  onStart,
  onStop,
  onLap,
  onReset,
}) {
  return (
    <ControlsWrapper>
      <Button
        variant={isRunning ? "danger" : "primary"}
        onClick={isRunning ? onStop : onStart}
      >
        {isRunning ? "STOP" : "START"}
      </Button>

      <Button onClick={onLap} disabled={!isRunning}>
        LAP
      </Button>

      <Button
        onClick={onReset}
        disabled={elapsedMs === 0 && lapsCount === 0 && !isRunning}
      >
        RESET
      </Button>
    </ControlsWrapper>
  );
}
