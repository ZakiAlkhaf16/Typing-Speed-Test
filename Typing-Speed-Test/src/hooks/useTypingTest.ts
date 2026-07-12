import { useState, useEffect, useRef, useCallback } from 'react';
import type { Passage, TestMode, TypingStats } from '../types';

interface UseTypingTestParams {
  passage: Passage | null;
  mode: TestMode;
  duration?: number; // seconds, used only in 'timed' mode
}

interface UseTypingTestReturn {
  input: string;
  timeLeft: number;
  isRunning: boolean;
  isFinished: boolean;
  stats: TypingStats;
  handleInputChange: (value: string) => void;
  reset: () => void;
}

function calculateWPM(correctChars: number, elapsedSeconds: number): number {
  if (elapsedSeconds <= 0) return 0;
  const minutes = elapsedSeconds / 60;
  return Math.round(correctChars / 5 / minutes);
}

function calculateAccuracy(correctChars: number, totalTyped: number): number {
  if (totalTyped === 0) return 0;
  return Math.round((correctChars / totalTyped) * 100);
}

export function useTypingTest({ passage, mode, duration = 60 }: UseTypingTestParams): UseTypingTestReturn {
  const [input, setInput] = useState<string>('');
  const [timeLeft, setTimeLeft] = useState<number>(duration);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [correctChars, setCorrectChars] = useState<number>(0);
  const [totalTypedChars, setTotalTypedChars] = useState<number>(0);

  const startTimeRef = useRef<number | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stop = useCallback(() => {
    setIsRunning(false);
    setIsFinished(true);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!isRunning) return;

    intervalRef.current = setInterval(() => {
      if (mode === 'timed') {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            stop();
            return 0;
          }
          return prev - 1;
        });
      } else {
        setTimeLeft((prev) => prev + 1);
      }
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, mode, stop]);

  const handleInputChange = useCallback(
    (value: string) => {
      if (!passage || isFinished) return;

      if (!isRunning && value.length > 0) {
        setIsRunning(true);
        startTimeRef.current = Date.now();
      }

      let correct = 0;
      for (let i = 0; i < value.length; i++) {
        if (value[i] === passage.text[i]) correct++;
      }

      setCorrectChars(correct);
      setTotalTypedChars(value.length);
      setInput(value);

      if (mode === 'passage' && value.length >= passage.text.length) {
        stop();
      }
    },
    [passage, isRunning, isFinished, mode, stop]
  );

  const reset = useCallback(() => {
    setInput('');
    setTimeLeft(mode === 'timed' ? duration : 0);
    setIsRunning(false);
    setIsFinished(false);
    setCorrectChars(0);
    setTotalTypedChars(0);
    startTimeRef.current = null;
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, [mode, duration]);

  useEffect(() => {
    reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [passage?.id, mode]);

  const elapsedSeconds = mode === 'timed' ? duration - timeLeft : timeLeft;

  const stats: TypingStats = {
    wpm: calculateWPM(correctChars, elapsedSeconds),
    accuracy: calculateAccuracy(correctChars, totalTypedChars),
    correctChars,
    incorrectChars: totalTypedChars - correctChars,
    totalTypedChars,
  };

  return { input, timeLeft, isRunning, isFinished, stats, handleInputChange, reset };
}