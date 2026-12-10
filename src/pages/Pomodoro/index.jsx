import { useEffect, useState } from "react";
import useTimer from "../../hooks/useTimer";
import TimerDisplay from "../../components/timer/TimerDisplay";
import TimerControls from "../../components/timer/TimerControls";
import Button from "../../components/common/button";
import { playBeep } from "../../assets/sounds/sound.js";

import { Page, TimerSection, PhaseButtons, Settings } from "./styles";

const DEFAULT_DURATIONS = {
  focus: 25,
  shortBreak: 5,
  longBreak: 15,
};

const PHASES = {
  focus: "Focus",
  shortBreak: "Short Break",
  longBreak: "Long Break",
};

export default function Pomodoro() {
  const [phase, setPhase] = useState("focus");
  const [durations, setDurations] = useState(DEFAULT_DURATIONS);
  const [completedSessions, setCompletedSessions] = useState(0);

  const timer = useTimer(durations[phase] * 60 * 1000, handleComplete);

  function handleComplete() {
    playBeep();

    if (phase === "focus") {
      const completed = completedSessions + 1;

      setCompletedSessions(completed);

      setPhase(completed % 4 === 0 ? "longBreak" : "shortBreak");
    } else {
      setPhase("focus");
    }
  }

  // Reset the timer when the phase changes
  useEffect(() => {
    timer.reset(durations[phase] * 60 * 1000);
  }, [phase, durations]);

  const changePhase = (newPhase) => {
    if (timer.isRunning) return;

    setPhase(newPhase);
  };

  const updateDuration = (key, value) => {
    const number = Math.max(1, Math.min(120, Number(value) || 1));

    setDurations((previous) => ({
      ...previous,
      [key]: number,
    }));
  };

  const resetSessions = () => {
    timer.reset(durations[phase] * 60 * 1000);
    setPhase("focus");
    setCompletedSessions(0);
  };

  const skipRound = () => {
    setPhase(phase === "focus" ? "shortBreak" : "focus");
  };

  return (
    <Page>
      <h1 style={{ textAlign: "center" }}>Pomodoro</h1>
      <p style={{ textAlign: "center" }}>Focus on one thing at a time.</p>

      <TimerSection>
        <PhaseButtons>
          {Object.entries(PHASES).map(([key, label]) => (
            <Button
              key={key}
              variant={phase === key ? "primary" : "secondary"}
              disabled={timer.isRunning}
              onClick={() => changePhase(key)}
            >
              {label}
            </Button>
          ))}
        </PhaseButtons>

        <h2>{PHASES[phase]}</h2>

        <TimerDisplay remaining={timer.remaining} />

        <TimerControls
          isRunning={timer.isRunning}
          onStart={timer.start}
          onPause={timer.pause}
          onReset={() => timer.reset(durations[phase] * 60 * 1000)}
          onSkip={skipRound}
          startLabel={phase === "focus" ? "Start Focus" : "Start Break"}
        />

        <p>Completed sessions: {completedSessions}/4</p>
      </TimerSection>

      <Settings>
        <h3>Duration Settings</h3>

        {Object.entries(PHASES).map(([key, label]) => (
          <label key={key}>
            {label}
            <input
              type="number"
              min="1"
              max="120"
              value={durations[key]}
              disabled={timer.isRunning}
              onChange={(e) => updateDuration(key, e.target.value)}
            />
            <span>min</span>
          </label>
        ))}
      </Settings>

      <Button onClick={resetSessions}>Reset Pomodoro</Button>
    </Page>
  );
}
