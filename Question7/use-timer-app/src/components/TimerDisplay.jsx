import React from "react";
import useTimer from "../hooks/useTimer";

export default function TimerDisplay() {
    const { timer, isRunning, startTimer, stopTimer, resetTimer } = useTimer();

    return (
        <div style={{ textAlign: "center", marginTop: 40 }}>
            <h2>⏱ Timer: {timer}s</h2>
            <p>Status: {isRunning ? "Running" : "Stopped"}</p>
            <button onClick={startTimer}>Start</button>
            <button onClick={stopTimer} style={{ marginLeft: 10 }}>Stop</button>
            <button onClick={resetTimer} style={{ marginLeft: 10 }}>Reset</button>
        </div>
    );
}
