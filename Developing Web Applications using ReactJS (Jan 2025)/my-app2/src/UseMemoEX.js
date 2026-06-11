import React, { useMemo, useState } from "react";
import Todo from "./Todo";

function UseMemoEX() {
  const [count, setCount] = useState(0);
  const [todos, setTodos] = useState([]);
  const calculation = useMemo(() => expensiveCal(count), [count]);

  const addTodo = () => {
    setTodos((t) => [...t, "new todo"]);
  };
  const increment = () => {
    setCount((c) => c + 1);
  };

  return (
    <div>
      <hr />
      <Todo todos={todos} addTodo={addTodo}></Todo>
      <hr />
      <h1>COUNT : {count}</h1>
      <button onClick={increment}>Click here</button>
      <h2>{calculation}</h2>
    </div>
  );
}
const expensiveCal = (num) => {
  for (let i = 0; i < 100000; i++) {
    num += 1;
  }
  return num;
};

export default UseMemoEX;
