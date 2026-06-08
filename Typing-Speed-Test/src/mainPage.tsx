import React from 'react';
export default function MainPage() {
    const [wpm, setWpm] = React.useState(0);
    const [accuracy, setAccuracy] = React.useState(0);
    const [timeLeft, setTimeLeft] = React.useState(60);
    const mode = ["Timed(60s)","Passage"];
    const difficulty = ["Easy","Medium","Hard"];
return (
    <>
    <div className="main-page">
        <h2 className="main-page-wpm">WPM: {wpm}</h2>
        <h2 className="main-page-accuracy">Accuracy: {accuracy}%</h2>
        <h2 className="main-page-time-left">Time Left: {timeLeft}s</h2>
        <h2 className="main-page-difficulty">Difficulty: {difficulty[0]} {difficulty[1]} {difficulty[2]} </h2>
        <h2 className="main-page-mode">Mode: {mode[0]} {mode[1]}</h2>
        </div>
    </>
)
}