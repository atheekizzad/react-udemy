import React, { useState } from "react";
import UseDoc from "./useDocument";

function Customhooks() {
  const [count, setCount] = useState(0);
  UseDoc(count);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Click {count}</button>
    </div>
  );
}

export default Customhooks;
