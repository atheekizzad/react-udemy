import React from "react";

function ConditionalRendering() {
  const isLogged = false;
  if (isLogged) {
    return <h1>Logged in</h1>;
  } else {
    return <h1>Not logged in</h1>;
  }
}

function ConditionalRendering2() {
  const counter = 5;
  return (
    <div>
      {counter == 5 && <h1>Counter is five</h1>}
      {counter != 5 && <h1>Conuter is not five</h1>}
    </div>
  );
}

function ConditionalRendering3() {
  const myLog = false;
  return (
    <div>
      <h1>{myLog ? "yeah true" : "no false"}</h1>
    </div>
  );
}

export { ConditionalRendering, ConditionalRendering2, ConditionalRendering3 };
