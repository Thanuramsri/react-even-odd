// Write your code here

import {useState} from 'react'

const EvenOddApp = () => {
  const [count, setCount] = useState(0)

  const onIncrement = () => {
    const randomValue = Math.floor(Math.random() * 101)
    const newCount = count + randomValue
    setCount(newCount)
  }

  const isEven = count % 2 === 0
  return (
    <div className="app-container">
      <div className="counter-card">
        <h1 className="count">Count {count}</h1>
        <p className="parity">Count is {isEven ? 'Even' : 'Odd'}</p>

        <button className="button" onClick={onIncrement}>
          Increment
        </button>
        <p className="note">*Increase By Random Number Between 0 to 100</p>
      </div>
    </div>
  )
}

export default EvenOddApp
