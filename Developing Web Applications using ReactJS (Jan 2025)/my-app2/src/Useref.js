import React, { useRef } from "react";

function Useref() {
  const InputElement = useRef();
  const clickhandler = () => {
    alert(InputElement.current.value);
  };
  return (
    <div>
      <input type="text" ref={InputElement}></input>
      <button onClick={clickhandler}>Click</button>
    </div>
  );
}

export default Useref;
