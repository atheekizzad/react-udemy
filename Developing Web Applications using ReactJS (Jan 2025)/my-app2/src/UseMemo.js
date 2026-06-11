import React, { useState } from "react";
import Todo from "./Todo";
import { useMemo } from "react";
function UseMemo() {
  const [count, setCount] = useState(0);
  const [todo, setTodo] = useState([]);
  const calculation = useMemo(() => expensiveCal(count), [count]);
  const increment = () => {
    setCount((c) => c + 1);
  };
  const addTodo = () => {
    setTodo((t) => [...t, "new Todo"]);
  };
  function expensiveCal(num) {
    console.log("cal....");
    for (let i = 0; i < 1000000000; i++) {
      num += 1;
    }
    return num;
  }
  return (
    <>
      <Todo todos={todo} addTodo={addTodo}></Todo>
      <hr />
      <h1>count {count}</h1>
      <button onClick={increment}>+</button>
      <h1>{calculation}</h1>
    </>
  );
}

export default UseMemo;
