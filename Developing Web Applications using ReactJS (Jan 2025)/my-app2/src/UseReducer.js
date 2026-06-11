import React from "react";
import { useReducer } from "react";

const initalValue = 0;

const reducer = (state, action) => {
  switch (action) {
    case "increment":
      return state + 1;
    case "decrement":
      return state - 1;
    case "reset":
      return initalValue;
    default:
      return state;
  }
};

function UseReducer() {
  const [count, dispatch] = useReducer(reducer, initalValue);
  return (
    <div>
      <h1>Count {count}</h1>
      <button onClick={() => dispatch("increment")}>Click here to +</button>
      <button onClick={() => dispatch("decrement")}>Click here to -</button>
      <button onClick={() => dispatch("reset")}>Click here to Z</button>
      <button onClick={() => dispatch("default")}>Click here to D</button>
    </div>
  );
}

export default UseReducer;
