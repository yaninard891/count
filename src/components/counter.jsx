import { useState } from "react";
import "./counter.css";





const Counter =({title}) => {

    const [count, setCount] = useState(0);
    
    const handleCount= (operator) => {
        if (operator === "restar" && count > 0) {
            setCount(count - 1);
        }
        if (operator === "sumar") {
            setCount(count + 1);
        }
    }

    return(
        <div className="conteiner">
            <h1> {title.toUpperCase()} </h1>

            <div className= "counter-buttons">

            <button onClick={() => handleCount("sumar")}> sumar </button>
            <p> {count} </p>
            <button onClick={() => handleCount("restar")}> restar </button>

            </div>

        </div> 
    
    );
};

export default Counter;