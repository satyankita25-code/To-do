

import React from 'react'
import { useState } from 'react'

function Counter() {
    const [counter, setCounter] = React.useState(0);
    const setCounterValue = (value) => {
        if (value > 20) {
            setCounter(20);
        } else if (value < 0) {
            setCounter(0);
        } else {
            setCounter(value);
        }
    
    
    }
  return (
    <div>
        <div>
            <h1>Counter App</h1>
            <h2>Counter Value: {counter}</h2>
            <button onClick={() => setCounterValue(counter + 5)}>Increment</button>
            <button disabled={counter === 0} onClick={() => setCounterValue(counter - 5)} >
                Decrement
            </button>
            <p>{ counter >= 20 ? "Maximum Limit Reached" : ""}</p>
        </div>
    </div>
  )

}
export default Counter
