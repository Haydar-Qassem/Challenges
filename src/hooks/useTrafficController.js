import { useState, useEffect, useCallback } from "react";

import { PHASES, NEXT_PHASE } from "../constants/trafficPhases";

const DIRECTIONS = ["north", "south", "east", "west"];
const PHASE_DURATION = 3;

const randomDrivers = () =>
  Object.fromEntries(
    DIRECTIONS.map((direction) => [
      direction,
      Math.floor(Math.random() * 5) + 2,
    ]),
  );

export const getSignalState = (phase, direction) => {
  const isNS = direction === "north" || direction === "south";

  if (
    phase === PHASES.ALL_YELLOW_TO_GREEN ||
    phase === PHASES.ALL_YELLOW_TO_RED
  ) {
    return "yellow";
  }
  if (phase === PHASES.NS_RED) return isNS ? "red" : "green";
  if (phase === PHASES.NS_GREEN) return isNS ? "green" : "red";

  return "red";
};

export default function useTrafficController() {
  const [phase, setPhase] = useState(PHASES.NS_RED);
  const [secondsLeft, setSecondsLeft] = useState(PHASE_DURATION);

  const [isAuto, setIsAuto] = useState(true);
  const [isRunning, setIsRunning] = useState(true);

  const [cycle, setCycle] = useState(1);
  const [drivers, setDrivers] = useState(randomDrivers);

  const [waitingTimes, setWaitingTimes] = useState({
    north: 0,
    south: 0,
    east: 0,
    west: 0,
  });

  const advancePhase = useCallback(() => {
    const nextPhase = NEXT_PHASE[phase];

    setPhase(nextPhase);
    setSecondsLeft(PHASE_DURATION);

    if (phase === PHASES.ALL_YELLOW_TO_RED) {
      setCycle((prev) => prev + 1);
      setDrivers(randomDrivers());
    }
  }, [phase]);

  useEffect(() => {
    if (!isAuto || !isRunning) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          advancePhase();
          return PHASE_DURATION;
        }

        return prev - 1;
      });

      setWaitingTimes((prev) => {
        return Object.fromEntries(
          DIRECTIONS.map((direction) => [
            direction,
            getSignalState(phase, direction) === "red"
              ? prev[direction] + 1
              : 0,
          ]),
        );
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isAuto, isRunning, phase, advancePhase]);

  const next = () => {
    advancePhase();
  };

  const toggleAuto = () => {
    setIsAuto((prev) => !prev);
    setIsRunning(true);
    setSecondsLeft(PHASE_DURATION);
  };

  const toggleRunning = () => {
    setIsRunning((prev) => !prev);
  };

  const reset = () => {
    setPhase(PHASES.NS_RED);
    setSecondsLeft(PHASE_DURATION);
    setCycle(1);
    setDrivers(randomDrivers());
    setWaitingTimes({
      north: 0,
      south: 0,
      east: 0,
      west: 0,
    });
    setIsRunning(true);
    setIsAuto(true);
  };

  return {
    phase,
    secondsLeft,
    isAuto,
    isRunning,
    cycle,
    drivers,
    waitingTimes,
    next,
    toggleAuto,
    toggleRunning,
    reset,
  };
}
