import { Controls } from "./styles";
import Button from "../common/button";

export default function TimerControls({
  isRunning,
  onStart,
  onPause,
  onReset,
  onSkip,
  startLabel = "Start",
}) {
  return (
    <Controls>
      {isRunning ? (
        <Button variant="danger" onClick={onPause}>
          Pause
        </Button>
      ) : (
        <Button variant="primary" onClick={onStart}>
          {startLabel}
        </Button>
      )}

      <Button onClick={onReset}>Reset</Button>
      {onSkip && (
        <Button onClick={onSkip}>
          Skip round
        </Button>
      )}
    </Controls>
  );
}
