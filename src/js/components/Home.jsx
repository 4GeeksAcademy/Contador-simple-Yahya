import React from "react";
import { useState, useEffect } from "react";
import SecondsCounter from "./SecondsCounter.jsx";

const Home = () => {
  // Segundos actuales
  const [seconds, setSeconds] = useState(0);

  // Control del intervalo
  const [isRunning, setIsRunning] = useState(true);

  // Modo cuenta atrás
  const [isCountdown, setIsCountdown] = useState(false);

  // Valor inicial para la cuenta atrás
  const [startValue, setStartValue] = useState(60);

  useEffect(() => {
    if (!isRunning) return;

    const intervalId = setInterval(() => {
      setSeconds((prev) => {
        if (isCountdown) {
          return prev > 0 ? prev - 1 : 0;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isRunning, isCountdown]);

  // Reset del contador
  const handleReset = () => {
    setSeconds(isCountdown ? startValue : 0);
  };

  // Iniciar cuenta atrás
  const handleCountdownStart = () => {
    setIsCountdown(true);
    setSeconds(startValue);
    setIsRunning(true);
  };

  return (
    <div className="container mt-5 text-center">
      <SecondsCounter seconds={seconds} />

      <div className="mt-4 d-flex justify-content-center gap-2">
        <button
          className="btn btn-warning"
          onClick={() => setIsRunning(!isRunning)}
        >
          {isRunning ? "Pausar" : "Reanudar"}
        </button>

        <button className="btn btn-danger" onClick={handleReset}>
          Reset
        </button>
      </div>

      <div className="mt-4">
        <input
          type="number"
          className="form-control w-25 mx-auto"
          value={startValue}
          onChange={(e) => setStartValue(Number(e.target.value))}
        />
        <button className="btn btn-primary mt-2" onClick={handleCountdownStart}>
          Iniciar cuenta atrás
        </button>
      </div>
    </div>
  );
};

export default Home;
