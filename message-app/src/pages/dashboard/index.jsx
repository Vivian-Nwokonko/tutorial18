import React, { useState } from 'react'

export const Dashboard = () => {

  const [result, setResult] = useState('');
  const handleClick = (e) => {
    setResult((prev) => prev.concat(e.target.id))

  }

  const clearAll = () => setResult('');
  const deleteOne = () => setResult(result.slice(0, -1));
  const calculate = () => {

    try {
      setResult(eval(result).toString())
    } catch (error) {
      setResult('Error')
    }
  }






  return (
    <div className='min-h-screen w-screen bg-yellow-200 flex flex-col items-center gap-10 px-3 py-10'>
      <h1 className='text-4xl text-blue-400 font-bold'>Calculator</h1>
      <div className='bg-black text-white rounded-lg w-96 p-6 shadow-lg'>
        <input className=' bg-white p-2 mb-4 w-full text-2xl border border-gray-300  font-semibold text-black text-right' type="text" value={result} readOnly />
        <div className='grid grid-cols-4 gap-2'>
          <button onClick={clearAll} type='button' className='p-4 bg-blue-500 text-white rounded  hover:bg-blue-600'>AC</button>
          <button onClick={deleteOne} type='button' className='p-4 bg-blue-500 text-white rounded  hover:bg-blue-600'>DEL</button>
          <button onClick={handleClick} type='button' className='p-4 bg-blue-500 text-white rounded  hover:bg-blue-600' id='.'>.</button>
          <button onClick={handleClick} type='button' className='p-4 bg-blue-500 text-white rounded  hover:bg-blue-600' id='/'>/</button>
          <button onClick={handleClick} type='button' className='p-4 bg-blue-500 text-white rounded  hover:bg-blue-600' id='7'>7</button>
          <button onClick={handleClick} type='button' className='p-4 bg-blue-500 text-white rounded  hover:bg-blue-600' id='8'>8</button>
          <button onClick={handleClick} type='button' className='p-4 bg-blue-500 text-white rounded  hover:bg-blue-600' id='9'>9</button>
          <button onClick={handleClick} type='button' className='p-4 bg-blue-500 text-white rounded  hover:bg-blue-600' id='*'>*</button>
          <button onClick={handleClick} type='button' className='p-4 bg-blue-500 text-white rounded  hover:bg-blue-600' id='4'>4</button>
          <button onClick={handleClick} type='button' className='p-4 bg-blue-500 text-white rounded  hover:bg-blue-600' id='5'>5</button>
          <button onClick={handleClick} type='button' className='p-4 bg-blue-500 text-white rounded  hover:bg-blue-600' id='6'>6</button>
          <button onClick={handleClick} type='button' className='p-4 bg-blue-500 text-white rounded  hover:bg-blue-600' id='-'>-</button>
          <button onClick={handleClick} type='button' className='p-4 bg-blue-500 text-white rounded  hover:bg-blue-600' id='1'>1</button>
          <button onClick={handleClick} type='button' className='p-4 bg-blue-500 text-white rounded  hover:bg-blue-600' id='2'>2</button>
          <button onClick={handleClick} type='button' className='p-4 bg-blue-500 text-white rounded  hover:bg-blue-600' id='3'>3</button>
          <button onClick={handleClick} type='button' className='p-4 bg-blue-500 text-white rounded  hover:bg-blue-600' id='+'>+</button>
          <button onClick={handleClick} type='button' className='p-4 bg-blue-500 text-white rounded  hover:bg-blue-600' id='00'>00</button>
          <button onClick={handleClick} type='button' className='p-4 bg-blue-500 text-white rounded  hover:bg-blue-600' id='0'>0</button>
          <button onClick={calculate}   type='button' className='p-4 bg-blue-500 text-white rounded  hover:bg-blue-600 col-span-2' id='='>=</button>










        </div>

      </div>

    </div>
  )
}
