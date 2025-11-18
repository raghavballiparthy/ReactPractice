import React from "react";
import {useState} from "react";
function TextInput(){
    const [text, setText] = useState("");
    console.log("You have entered: ", text);
    return(
        <div>
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value) }
                />
            <p>You have entered: {text}</p>
        </div>
        
    )
}
export default TextInput;