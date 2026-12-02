import react from 'react';
import useTimer from './useTimer.jsx'
const Usetimerbody = () => {
    const { minutes, paused, timeLeft, changeTime, startTimer, pauseTimer, resetTimer, togglePause } = useTimer()
    const minutesLeft = Math.floor(timeLeft / 60)
    const secondsLeft = timeLeft % 60
    return (
        <div>
            <h1>Timer</h1>
            <h2>{minutesLeft}:{secondsLeft < 10 ? `0${secondsLeft}` : secondsLeft}</h2>
            <label>Set timer:</label>
            <input type="number" value={minutes} onChange={(e) => changeTime(e.target.value)} disabled={timeLeft > 0 && !paused} />
            <div>
                <button onClick={startTimer}>Start Timer</button>
                <button onClick={pauseTimer} disabled={timeLeft === 0 || paused}>Pause Timer</button>
                <button onClick={togglePause} disabled={timeLeft === 0}>Resume Timer</button>
                <button onClick={resetTimer}>Reset Timer</button>

            </div>

        </div>
    )
}
export default Usetimerbody;