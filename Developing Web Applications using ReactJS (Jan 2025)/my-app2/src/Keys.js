import React from "react";

function Keyss() {
  const employe = [
    { id: 1, name: "user 1", age: 30 },
    { id: 2, name: "user 2", age: 40 },
    { id: 3, name: "user 2", age: 50 },
  ];
  const empList = employe.map((emp) => {
    return (
      <li key={emp.id}>
        Name:{emp.name} & Age:{emp.age}
      </li>
    );
  });
  return <ul>{empList}</ul>;
}

export default Keyss;
