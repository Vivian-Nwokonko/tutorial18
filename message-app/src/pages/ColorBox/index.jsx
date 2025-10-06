import React, { useState } from 'react';

export const ColorBox = () => {
  // State to track the current background color
  const [color, setColor] = useState('bg-blue-500');

  // Array of colors to switch between
  const colors = ['bg-blue-500', 'bg-red-500', 'bg-green-500', 'bg-yellow-500'];

  // Function to change the color
  const changeColor = () => {
    // Pick a random color from the array
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setColor(randomColor);
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className={`w-64 h-64 ${color} transition-colors duration-300`}>
        <button
          onClick={changeColor}
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white px-4 py-2 rounded-lg shadow-md hover:bg-gray-200 transition-colors"
         >
          Change Color
        </button>
      </div>
    </div>
  );
};


