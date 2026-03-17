import React from 'react'

const Counter = ({number, decreaseNumber, increaseNumber}) => {
  return (
    <div>
      <h1>{number}</h1>
      <button onClick={increaseNumber}>Increase</button>
           <button onClick={decreaseNumber}>Decrease</button>
    </div>
  )
}

export default Counter
