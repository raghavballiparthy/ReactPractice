import React from "react";
import { useState } from "react";

function Child({message}){
    return(
        <p>Static child text. The text coming from parent is:  {message}</p>
    )
}

function Parent() {
    const [message, setMessage] = useState("Hello from Parent!");
    return(
        <div>
            <Child message={message} />
            <button onClick={() => setMessage("message Updated")} >Update Message</button>
        </div>
    )
}

export default Parent;

