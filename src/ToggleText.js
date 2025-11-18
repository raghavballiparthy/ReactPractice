import React from "react";
import {useState} from "react";

function ToggleText(){
    const [isVisible, setIsvisible] = useState(true);
    console.log("The value of isVisible is: ", isVisible);
    return(
        <div>
            <button onClick={() => setIsvisible(!isVisible)}>
                {isVisible ? "Hide " : "Show "}text</button>
            {isVisible && <p> This is toggle capable text!"</p>}
        </div>
    )
}
export default ToggleText;