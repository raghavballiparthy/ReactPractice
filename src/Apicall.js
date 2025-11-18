import React  from "react";
import {useState, useEffect} from "react";

function JokeFetcher() {
    const [joke, setJoke] = useState("");
    const fetchJoke = async () => {
        const response = await fetch("https://api.chucknorris.io/jokes/random");
        const data     = await response.json();
        setJoke(data.value);    
    };
    useEffect(()=>{
        fetchJoke();
    },[]);
    return(
        <div>
            <p>{joke}</p>
            <button onClick={fetchJoke}>New Joke</button>
        </div>
    );
}
export default JokeFetcher;

