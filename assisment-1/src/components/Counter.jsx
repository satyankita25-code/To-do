//The counter value should start from 0.
//Clicking the Increment button should increase the counter by 5.
//Clicking the Decrement button should decrease the counter by 5.
//When the counter value is 0, the Decrement button should be disabled.
//If the counter value becomes greater than 20, display the message:
//Maximum Limit Reached
/*The application should contain:
Heading
Counter Display
Increment Button
Decrement Button
Conditional Message
*/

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
