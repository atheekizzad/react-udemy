import React, { useContext, useEffect, useState } from "react";
import { createContext } from "react";
const UserContext = createContext();

function Hook() {
  const [Color, setColor] = useState("red");
  const [Count, setCount] = useState(0);

  useEffect(() => {
    setTimeout(() => {
      setCount((Count) => Count + 1);
    }, 1000);
  }, []);

  return (
    <UserContext.Provider value={Color}>
      <h1>my color is {Color}</h1>
      <button
        onClick={() => {
          setColor("Yellow");
        }}
      >
        Click
      </button>
      <h3>rendered {Count}</h3>
      <Hook2></Hook2>
    </UserContext.Provider>
  );
}

function Hook2() {
  return (
    <>
      <h1>Child 1</h1>
      <Hook3></Hook3>
    </>
  );
}

function Hook3() {
  return (
    <>
      <h1>Child 2</h1>
      <Hook4></Hook4>
    </>
  );
}
function Hook4() {
  const User = useContext(UserContext);
  return (
    <>
      <h1>Child 3 {User}</h1>
    </>
  );
}

export default Hook;
