import React from "react";
import { useState } from "react";

function Counter(){
    const [count, setCount] = useState(0);
    console.log("count value: ", count);
    return(
        <div>
            <button onClick={()=> setCount(count+1)}>Increment</button>
            <button onClick={()=> setCount(count-1)}>Decrement</button>
            <h4>Count: {count} </h4> 
        </div>
    )
}
export default Counter;