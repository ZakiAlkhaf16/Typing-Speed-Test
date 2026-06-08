
export default function TopBar(topScore: number =0) {
  return (
    <div className="top-bar">
      <h1 className="tob-bar-title">Typing Speed Test</h1>
      <p className="tob-bar-p">Type as Fast As You Can in 60 seconds</p>
        <h2 className="tob-bar-personal-best">Personal Best: {topScore} WPM</h2>
    </div>
  )
}
