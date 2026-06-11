import { useEffect } from "react";

function UseDoc(count) {
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);
}
export default UseDoc;
