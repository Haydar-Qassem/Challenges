import { useState, useRef, useEffect } from "react";

const TICK_RATE = 50;

export default function useTimer(initialDuration, onComplete) {
  const [duration, setDuration] = useState(initialDuration);
  const [remaining, setRemaining] = useState(initialDuration);
  const [isRunning, setIsRunning] = useState(false);

  const endTimeRef = useRef(null);
  const callbackRef = useRef(onComplete);

  useEffect(() => {
    callbackRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (!isRunning) return;

    const tick = () => {
      const timeLeft = Math.max(0, endTimeRef.current - performance.now());

      setRemaining(timeLeft);

      if (timeLeft <= 0) {
        setIsRunning(false);
        endTimeRef.current = null;
        callbackRef.current?.();
      }
    };

    const interval = setInterval(tick, TICK_RATE);

    return () => clearInterval(interval);
  }, [isRunning]);

  const start = () => {
    if (isRunning || remaining <= 0) return;

    endTimeRef.current = performance.now() + remaining;
    setIsRunning(true);
  };

  const pause = () => {
    if (!isRunning) return;

    const timeLeft = Math.max(0, endTimeRef.current - performance.now());

    setRemaining(timeLeft);
    endTimeRef.current = null;
    setIsRunning(false);
  };

  const reset = (newDuration = duration) => {
    setIsRunning(false);
    endTimeRef.current = null;
    setDuration(newDuration);
    setRemaining(newDuration);
  };

  return {
    duration,
    remaining,
    isRunning,
    start,
    pause,
    reset,
    setDuration,
  };
}
