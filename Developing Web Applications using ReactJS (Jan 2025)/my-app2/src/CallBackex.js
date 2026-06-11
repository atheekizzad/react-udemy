import React, { useCallback, useState } from "react";
import Todo from "./Todo";
import UseCallback from "./UseCallback";

function CallBackex() {
  const [count, setCount] = useState(0);
  const [todos, setTodos] = useState([]);

  const increment = () => {
    console.log("render 1");
    setCount((c) => c + 1);
  };
  const addTodo = useCallback(() => {
    setTodos((t) => [...t, "new todo"]);
  }, [todos]);
  return (
    <div>
      <hr />
      <button onClick={increment}>Click</button>
      <h1>{count}</h1>
      <Todo todos={todos} addTodo={addTodo}></Todo>
    </div>
  );
}

export default CallBackex;
