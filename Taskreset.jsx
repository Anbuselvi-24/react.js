import {useState} from "react";
function Taskreset(){
    const[count, setCount] = useState(0);
    const increment =() =>{
        setCount(count+1);
    };
    const decrement =() => {
        setCount(count-1);
    };
    const reset =() => {
        setCount(0);
    };
    return(
    <div>
        <h1>Count,Reset</h1>
        {count}
<button onClick={increment}>+</button>
<button onClick={decrement}>-</button>
<button onClick={reset}>Reset</button>
    </div>
);
}
export default Taskreset;