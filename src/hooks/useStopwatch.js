import { useState, useEffect, useRef, useCallback } from "react";

export default function useStopwatch() {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);

  // Timer references
  const intervalRef = useRef(null);
  const startTimeRef = useRef(0);
  const accumulatedTimeRef = useRef(0);
  const runningRef = useRef(false);

  // Lap references
  const previousLapTimeRef = useRef(0);
  const lapIdRef = useRef(1);

  const getCurrentTime = useCallback(() => {
    if (!runningRef.current) {
      return accumulatedTimeRef.current;
    }

    return (
      accumulatedTimeRef.current + (performance.now() - startTimeRef.current)
    );
  }, []);

  const start = useCallback(() => {
    // Prevent multiple starts
    if (runningRef.current) return;

    runningRef.current = true;
    startTimeRef.current = performance.now();

    setIsRunning(true);
  }, []);

  const stop = useCallback(() => {
    if (!runningRef.current) return;

    const currentTime = getCurrentTime();

    accumulatedTimeRef.current = currentTime;
    runningRef.current = false;

    setElapsedMs(currentTime);
    setIsRunning(false);
  }, [getCurrentTime]);

  const reset = useCallback(() => {
    runningRef.current = false;

    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    startTimeRef.current = 0;
    accumulatedTimeRef.current = 0;
    previousLapTimeRef.current = 0;
    lapIdRef.current = 1;

    setElapsedMs(0);
    setIsRunning(false);
    setLaps([]);
  }, []);

  const recordLap = useCallback(() => {
    if (!runningRef.current) return;

    const totalMs = getCurrentTime();

    const splitMs = totalMs - previousLapTimeRef.current;

    previousLapTimeRef.current = totalMs;

    const newLap = {
      id: lapIdRef.current++,
      number: lapIdRef.current - 1,
      splitMs,
      totalMs,
    };

    setLaps((previousLaps) => [...previousLaps, newLap]);
  }, [getCurrentTime]);

  const deleteLap = useCallback((lapId) => {
    setLaps((prevLaps) => prevLaps.filter((lap) => lap.id !== lapId));
  }, []);

  // Interval management
  useEffect(() => {
    if (!isRunning) return;

    const updateTime = () => {
      setElapsedMs(getCurrentTime());
    };

    intervalRef.current = setInterval(updateTime, 10);

    updateTime();

    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isRunning, getCurrentTime]);

  return {
    elapsedMs,
    isRunning,
    laps,
    start,
    stop,
    reset,
    recordLap,
    deleteLap,
  };
}
