import {useState} from "react";

function Boxstyle () {
    const [isRed, setIsred] = useState(false);
    const boxStyle = {
            width: "100px",
            height: "100px",
            backgroundColor: isRed ? "red" : "blue"
    };

    return (
        <div>
            
            <button onClick={() => setIsred(!isRed)}>Toggle Color</button>
            <div style={boxStyle}>content</div>
        </div>
    );
}
export default Boxstyle;