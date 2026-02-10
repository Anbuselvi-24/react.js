import { useState } from "react";
function Counter() {
  const [count, setCount] = useState(0);
const increment = () => {
    if (count < 10) {
      setCount(count + 1);
    } else {
      alert("Counter should be less than ten");
    }
  };
const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    } else {
      alert("Counter should be more than zero");
    }
  };
return (
    <>
      <button onClick={increment}>+</button>   
      {count}
      <button onClick={decrement}>-</button>  
    </>
  );
}
export default Counter;
