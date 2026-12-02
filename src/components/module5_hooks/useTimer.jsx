import react from 'react';
import { useState, useEffect } from 'react';
const useTimer = () => {
    const [minutes, setMinutes] = useState('')
    const [paused, setPaused] = useState(0)
    const [timeLeft, setTimeleft] = useState(0)

    const changeTime = (value) => {
        setMinutes(value)
        if (value === '') {
            setTimeleft(0) // если поле пустое то все на 0
        }
        else {
            setTimeleft(Number(value) * 60) //переводим в минуты 
        }
    }
    const startTimer = () => {
        if (timeLeft > 0) {
            setPaused(false) // если оставшееся ыремя больше 0 то на паузу ставим false
        }
    }
    const pauseTimer = () => {
        setPaused(true) //просто ставим на паузу
    }
    const togglePause = () => {
        setPaused(!paused) // меняем на противоположное значение
    }
    const resetTimer = () => {
        setPaused(true) // ставим на паузу
        setTimeleft(Number(minutes) * 60) // изначально то что в минутах хранилось заново переводим 
    }
    useEffect(() => {
        if (paused) return // если на паузе то ничего не делаем 

        const timer = setInterval(() => {
            setTimeleft((prevTimeLeft) => Math.max(prevTimeLeft - 1, 0)) // уменьшаем на 1 секунду с интервал(чтоменяется,как часто) и не уходит в минус
        }, 1000)

        return () => clearInterval(timer) //очищаем интервал в зависимости от ПАУЗЫ
    }, [paused]) //зависимости от времени и паузы

    useEffect(() => {
        if (timeLeft === 0 && !paused) {
            setPaused(true)
        }
    }, [timeLeft]) //зависимость от времени

    return { minutes, paused, timeLeft, changeTime, startTimer, pauseTimer, resetTimer, togglePause }
}

export default useTimer;