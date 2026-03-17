import React, { useState } from 'react'
import Counter from './component/Counter';


const App = () => {
  const[number, setNumber] = useState(0);

  const increaseNumber = () => {
   return setNumber(number+1)
  }

 const decreaseNumber = () => {
  return setNumber(number-1);
 }
  return (
    <div>
      <Counter number={number} increaseNumber={increaseNumber} decreaseNumber={decreaseNumber} />
    </div>
  )
}

export default App
