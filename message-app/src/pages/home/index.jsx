import React, { useState } from 'react'

export const Home = () => {
  const [input, setInput] = useState('');

  const handleButtonClick = (value) => {
    setInput(input + value);
  };

  const calculate = () => {
    try {
      // Evaluate the expression
      setInput(eval(input).toString());
    } catch (error) {
      setInput('Error');
    }
  };

  const clearInput = () => {
    setInput('');
  };




  return (


    <div className='flex flex-col min-h-screen items-center justify-center bg-yellow-200'>
      <div className='bg-black text-white p-6 rounded-lg shadow-lg w-80 '>
        <input
          type="text"
          value={input}
          readOnly
          className="w-full p-2 text-right border border-gray-300 rounded mb-4"
        />

        <div className='grid grid-cols-4 gap-2'>
          {['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', '.', '=', '+'].map((btn) => (
            <button
              key={btn}
              className="p-4 bg-blue-500 text-white rounded hover:bg-blue-600"
              onClick={() => {
                if (btn === '=') {
                  calculate();
                } else if (btn === 'C') {
                  clearInput();
                } else {
                  handleButtonClick(btn);
                }
              }}
            >
              {btn}
            </button>
          ))}
          <button
            className="col-span-4 p-4 bg-red-500 text-white rounded hover:bg-red-600"
            onClick={clearInput}
          >
            C
          </button>
        </div>


      </div>
    </div>


  )
}


