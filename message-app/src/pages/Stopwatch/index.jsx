import React, { useState, useEffect } from 'react';

export const Stopwatch = () => {
  // State variables
  const [time, setTime] = useState(0); // time in seconds
  const [isRunning, setIsRunning] = useState(false); // flag to check if the stopwatch is running

  // Effect to handle time when the stopwatch is running
  useEffect(() => {
    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setTime(prevTime => prevTime + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  // Convert time (in seconds) to minutes and seconds format
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes < 10 ? '0' + minutes : minutes}:${remainingSeconds < 10 ? '0' + remainingSeconds : remainingSeconds}`;
  };

  // Handlers for buttons
  const startStopHandler = () => {
    setIsRunning(!isRunning);
  };

  const resetHandler = () => {
    setIsRunning(false);
    setTime(0);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900">
      <div className="bg-white p-6 rounded-lg shadow-xl">
        <h1 className="text-4xl font-bold text-gray-800">{formatTime(time)}</h1>

        <div className="mt-6 space-x-4">
          <button
            onClick={startStopHandler}
            className={`px-4 py-2 text-white rounded-lg ${
              isRunning ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'
            }`}
          >
            {isRunning ? 'Stop' : 'Start'}
          </button>
          <button
            onClick={resetHandler}
            className="px-4 py-2 text-white bg-gray-500 rounded-lg hover:bg-gray-600"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};


