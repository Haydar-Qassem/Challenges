import { ControlsWrapper, ControlButton, StatusText } from "./styles";

export default function TrafficControls({
  isAuto,
  isRunning,
  secondsLeft,
  cycle,
  next,
  toggleAuto,
  toggleRunning,
  reset,
}) {
  return (
    <ControlsWrapper>
      <StatusText>
        <span>{isAuto ? "AUTOMATIC" : "MANUAL"}</span>
        <span>Cycle {cycle}</span>
      </StatusText>

      <div className="timer">{isAuto ? `${secondsLeft}s` : "MANUAL"}</div>

      <div className="buttons">
        <ControlButton onClick={toggleAuto}>
          {isAuto ? "Manual Mode" : "Auto Mode"}
        </ControlButton>

        <ControlButton onClick={toggleRunning} disabled={!isAuto}>
          {isRunning ? "Pause" : "Resume"}
        </ControlButton>

        <ControlButton onClick={next}>Next →</ControlButton>

        <ControlButton $secondary onClick={reset}>
          Reset
        </ControlButton>
      </div>
    </ControlsWrapper>
  );
}
