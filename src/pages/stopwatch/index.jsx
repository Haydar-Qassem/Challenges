import { useEffect } from "react";

import useStopwatch from "../../hooks/useStopwatch";

import StopwatchDisplay from "../../components/stopwatch/StopwatchDisplay";
import StopwatchControls from "../../components/stopwatch/StopwatchControls";
import LapList from "../../components/stopwatch/LapList";

import { Page, Container, Main } from "./styles";

export default function Stopwatch() {
  const {
    elapsedMs,
    isRunning,
    laps,
    start,
    stop,
    reset,
    recordLap,
    deleteLap,
  } = useStopwatch();

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event) => {
      const target = event.target;

      const isTyping =
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

      if (
        isTyping ||
        event.ctrlKey ||
        event.altKey ||
        event.metaKey ||
        event.repeat
      ) {
        return;
      }

      switch (event.code) {
        case "Space":
          if (target instanceof HTMLElement && target.tagName === "BUTTON") {
            return;
          }

          event.preventDefault();

          if (isRunning) {
            stop();
          } else {
            start();
          }
          break;

        case "KeyL":
          if (isRunning) recordLap();
          break;

        case "KeyR":
          reset();
          break;

        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isRunning, start, stop, reset, recordLap]);

  return (
    <Page>
      <Container className="container">
        <Main>
          <StopwatchDisplay elapsedMs={elapsedMs} isRunning={isRunning} />

          <StopwatchControls
            isRunning={isRunning}
            elapsedMs={elapsedMs}
            lapsCount={laps.length}
            onStart={start}
            onStop={stop}
            onLap={recordLap}
            onReset={reset}
          />

          <div className="keyboard-hints">
            <span>
              <kbd>SPACE</kbd> Start / Stop
            </span>
            <span>
              <kbd>L</kbd> Lap
            </span>
            <span>
              <kbd>R</kbd> Reset
            </span>
          </div>
        </Main>
        <LapList laps={laps} onDelete={deleteLap} />
      </Container>
    </Page>
  );
}
