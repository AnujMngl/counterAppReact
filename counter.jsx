
import React, { useState } from "react";
import './style.css';


const Counter = () => {
  // let count = 0

  const [count, setCount] = useState(0);



  function increment() {
    // count++
    setCount(count + 1);
    console.log(count);
  }

  function decrement() {
    // count--
    setCount(count - 1);
    console.log(count);
  }

  function resetHandler() {
    // count = 0
    setCount(0);
    console.log(count);
  }

  return (
    <div className="container">
      <h1>Counter App</h1>
     
      <button className="i" onClick={increment}>+</button>
     
      <p className="count">{count}</p>
      <button className="i" onClick={decrement}>-</button>
      <br />
      <br />
      <button className="r" onClick={resetHandler}>Reset</button>
    </div>
  );
};

export default Counter;
