import React, { useEffect, useReducer, useRef, useState } from "react";
const initialValue = 0;
const reducer = (state, action) => {
  switch (action) {
    case "increment":
      return state + 1;
    case "decrement":
      return state - 1;
    case "reset":
      return initialValue;
    default:
      return state;
  }
};

function PracticeHooks() {
  const [color, setColor] = useState("red");
  const [count, setCount] = useState(0);
  const InputElement = useRef(0);
  const [state, dispatch] = useReducer(reducer, initialValue);

  useEffect(() => {
    setTimeout(() => {
      setCount((c) => c + 1, 1000);
    });
  }, []);

  const clickHandler = () => {
    alert(InputElement.current.value);
  };
  return (
    <div>
      <h1>{color}</h1>
      <button
        onClick={() => {
          setColor("white");
        }}
      >
        clikc
      </button>
      <hr />
      <h3>{count}</h3>
      <hr />
      <input type="text" ref={InputElement}></input>
      <button onClick={clickHandler}>Click here</button>
      <hr />
      <h1>Count {state}</h1>
      <button onClick={() => dispatch("increment")}>Click here to +</button>
      <button onClick={() => dispatch("decrement")}>Click here to -</button>
      <button onClick={() => dispatch("reset")}>Click here to Z</button>
      <button onClick={() => dispatch("default")}>Click here to D</button>
    </div>
  );
}

export default PracticeHooks;
