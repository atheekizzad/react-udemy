import React, { useCallback, useState } from "react";
import Todo from "./Todo";

function UseCallback() {
  const [count, setCount] = useState(0);
  const [todo, setTodo] = useState([]);

  const increment = () => {
    setCount((c) => c + 1);
  };
  const addTodo = useCallback(() => {
    setTodo((t) => [...t, "new Todo"]);
  }, [todo]);
  return (
    <>
      <Todo todos={todo} addTodo={addTodo}></Todo>
      <hr />
      <h1>count {count}</h1>
      <button onClick={increment}>+</button>
    </>
  );
}

export default UseCallback;
