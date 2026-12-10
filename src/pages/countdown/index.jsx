import { useState } from "react";
import useTimer from "../../hooks/useTimer";
import TimerDisplay from "../../components/timer/TimerDisplay";
import TimerControls from "../../components/timer/TimerControls";
import Button from "../../components/common/button";
import { playBeep } from "../../assets/sounds/sound";

import { Page, TimerSection, TimeInputs, Presets, Progress } from "./styles";

const presets = [60, 300, 600, 1500, 3600];

export default function Countdown() {
  const [selectedTime, setSelectedTime] = useState(5 * 60 * 1000);

  const timer = useTimer(selectedTime, playBeep);

  const handleTimeChange = (unit, value) => {
    if (timer.isRunning) return;

    const units = {
      hours: 3600000,
      minutes: 60000,
      seconds: 1000,
    };

    const newTime = Math.max(0, Number(value)) * units[unit];

    const current = {
      hours: Math.floor(selectedTime / 3600000),
      minutes: Math.floor((selectedTime % 3600000) / 60000),
      seconds: Math.floor((selectedTime % 60000) / 1000),
    };

    current[unit] = Math.max(
      0,
      Math.min(unit === "hours" ? 99 : 59, Number(value) || 0),
    );

    const total =
      current.hours * 3600000 +
      current.minutes * 60000 +
      current.seconds * 1000;

    setSelectedTime(total);
    timer.reset(total);
  };

  const handleReset = () => {
    timer.reset(selectedTime);
  };

  const progress =
    timer.duration > 0
      ? ((timer.duration - timer.remaining) / timer.duration) * 100
      : 0;

  return (
    <Page>
      <h1 style={{ textAlign: "center" }}>Countdown</h1>

      <TimerSection>
        <TimerDisplay remaining={timer.remaining} />

        <Progress>
          <div style={{ width: `${progress}%` }} />
        </Progress>

        <TimeInputs>
          {[
            ["hours", "Hours"],
            ["minutes", "Minutes"],
            ["seconds", "Seconds"],
          ].map(([unit, label]) => (
            <label key={unit}>
              {label}
              <input
                type="number"
                min="0"
                max={unit === "hours" ? 99 : 59}
                disabled={timer.isRunning}
                value={
                  unit === "hours"
                    ? Math.floor(selectedTime / 3600000)
                    : unit === "minutes"
                      ? Math.floor((selectedTime % 3600000) / 60000)
                      : Math.floor((selectedTime % 60000) / 1000)
                }
                onChange={(e) => handleTimeChange(unit, e.target.value)}
              />
            </label>
          ))}
        </TimeInputs>

        <Presets>
          {presets.map((seconds) => (
            <Button
              key={seconds}
              disabled={timer.isRunning}
              onClick={() => {
                const value = seconds * 1000;
                setSelectedTime(value);
                timer.reset(value);
              }}
            >
              {seconds < 3600
                ? `${seconds / 60} min`
                : `${seconds / 3600} hour`}
            </Button>
          ))}
        </Presets>

        <TimerControls
          isRunning={timer.isRunning}
          onStart={timer.start}
          onPause={timer.pause}
          onReset={handleReset}
        />
      </TimerSection>
    </Page>
  );
}
