import { useState, useEffect } from 'react';
export default function Countdown() {
    const [isRunning, setIsRunning] = useState(false);
    const [secondsLeft, setSecondsLeft] = useState(10);
    useEffect(() => {
        if (!isRunning || secondsLeft <= 0) return;
        const timer = setTimeout(() => {
            const nextSeconds = secondsLeft - 1;
            setSecondsLeft(nextSeconds);
            if (nextSeconds === 0) {
                setIsRunning(false);
            }
        }, 1000);
        return () => clearTimeout(timer);
    }, [isRunning, secondsLeft]);
    function start() {
        if (secondsLeft > 0) {
            setIsRunning(true);
        }
    }
    function reset() {
        setIsRunning(false);
        setSecondsLeft(10);
    }

    return (<div>
        <h1> {secondsLeft} Seconds</h1>
        <button onClick={start}>
            Start
        </button>
        <button onClick={() => setIsRunning(false)}>
            Pause
        </button>
        <button onClick={reset}>
            Reset
        </button>
    </div>);
}