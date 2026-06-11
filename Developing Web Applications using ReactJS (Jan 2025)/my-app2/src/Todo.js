import react from "react";
import { memo } from "react";

const Todos = (props) => {
  const todos = props.todos;
  const addTodo = props.addTodo;
  console.log("child render");
  return (
    <>
      <h2>My Todos</h2>
      {todos.map((todo, index) => {
        return <p key={index}>{todo}</p>;
      })}
      <button onClick={addTodo}>Add Todo</button>
    </>
  );
};

export default memo(Todos);
