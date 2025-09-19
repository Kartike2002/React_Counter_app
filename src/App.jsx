import './App.css'
import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  }

  const decrement = () => {
    setCount(count - 1);
  }

  return (
    <>
      <div className='container p-5 my-8 mx-auto min-h-[50vh] rounded-xl bg-yellow-200 w-1/2'>
        <div className=''>
          <div className='total-card'>
            <h2 className='text-2xl font-bold'>Total Count</h2>
            <p className='text-5xl font-bold justify-center flex mt-8'>{count}</p>
          </div>
          <div className='button-group flex justify-center gap-4 mt-8'>
            <button className='bg-blue-500 text-white px-4 py-2 rounded' onClick={increment}>+</button>
            <button className='bg-red-500 text-white px-4 py-2 rounded' onClick={decrement}>-</button>
          </div>
        </div>
       </div>
    </>
      )
}

export default App
