import './topBar.css';

interface TopBarProps {
  topScore?: number;
}

export default function TopBar({ topScore = 0 }: TopBarProps) {
  return (
    <div className="top-bar">
      <h1 className="top-bar-title">Typing Speed Test</h1>
      <p className="top-bar-p">Type as Fast As You Can in 60 seconds</p>
      <h2 className="top-bar-personal-best">Personal Best: {topScore} WPM</h2>
    </div>
  );
}