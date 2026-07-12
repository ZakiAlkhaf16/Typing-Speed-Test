import React, { useState, useMemo } from 'react';
import { usePassages } from './hooks/usePassages';
import { useTypingTest } from './hooks/useTypingTest';
import type { Difficulty, TestMode } from './types';
import './mainPage.css';

export default function MainPage() {
  const { data, loading, error } = usePassages();
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [mode, setMode] = useState<TestMode>('timed');
  const [passageIndex, setPassageIndex] = useState<number>(0);

  const passage = useMemo(() => {
    if (!data) return null;
    return data[difficulty][passageIndex] ?? null;
  }, [data, difficulty, passageIndex]);

  const { input, timeLeft, isFinished, stats, handleInputChange, reset } = useTypingTest({
    passage,
    mode,
    duration: 60,
  });

  function handleDifficultyChange(value: Difficulty) {
    setDifficulty(value);
    setPassageIndex(0);
  }

  function handleModeChange(value: TestMode) {
    setMode(value);
  }

  function renderPassage() {
    if (!passage) return null;
    return (
      <p className="main-page-passage">
        {passage.text.split('').map((char, i) => {
          let className = 'char-pending';
          if (i < input.length) {
            className = input[i] === char ? 'char-correct' : 'char-incorrect';
          }
          return (
            <span key={i} className={className}>
              {char}
            </span>
          );
        })}
      </p>
    );
  }

  if (loading) {
    return (
      <div className="main-page">
        <p>Loading passages...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="main-page">
        <p>Error loading passages: {error}</p>
      </div>
    );
  }

  return (
    <div className="main-page">
      <h2 className="main-page-wpm">WPM: {stats.wpm}</h2>
      <h2 className="main-page-accuracy">Accuracy: {stats.accuracy}%</h2>
      <h2 className="main-page-time-left">Time Left: {timeLeft}s</h2>

      <label htmlFor="difficulty">difficulty</label>
      <select
        name="difficulty"
        id="difficulty"
        value={difficulty}
        onChange={(e) => handleDifficultyChange(e.target.value as Difficulty)}
      >
        <option value="easy">Easy</option>
        <option value="medium">medium</option>
        <option value="hard">Hard</option>
      </select>

      <label htmlFor="mode">mode</label>
      <select
        name="mode"
        id="mode"
        value={mode}
        onChange={(e) => handleModeChange(e.target.value as TestMode)}
      >
        <option value="timed">Timed(60s)</option>
        <option value="passage">Passage</option>
      </select>

      <h2 className="main-page-mode">Mode: {mode}</h2>

      {renderPassage()}

      <textarea
        className="main-page-input"
        value={input}
        onChange={(e) => handleInputChange(e.target.value)}
        disabled={isFinished}
        placeholder="Start typing..."
        autoFocus
      />

      {isFinished && (
        <button className="main-page-reset" onClick={reset}>
          Try Again
        </button>
      )}
    </div>
  );
}