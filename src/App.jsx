import {React, useState }from "react";
import { Footer } from "./footer.jsx";
import Button from "./Button.jsx";

function App() {
const [input, setInput] = useState("");

const handleClick = (value) => {
    if (value === "C") {
        setInput("");// Clear input
    }
    else if (value === "=") {
        try {
            const result = eval(input);
            setInput(result.toString());    
        }
        catch (error) {
            setInput("Error");
        }}
    else {
        setInput(input + value);
    }

};
    return (
        <div>
    <div className="calculator">
        <h1>calculator</h1>
        <div className="calculator-brder1">
        <div className="calculator-brder">
            
            <div className="container">
                <input className="input-field" value={input}></input>
            <Button value="C" className="light-black" onClick={() => handleClick("C")}/>
            <Button value="(" className="light-black" onClick={() => handleClick("(")}/>
                 <Button value=")" className="light-black" onClick={() => handleClick(")")}/>
            <Button value="%" className="light-black" onClick={() => handleClick("%")}/>
            
            <Button value="7" onClick={() => handleClick("7")}/>
            <Button value="8" onClick={() => handleClick("8")}/>
            <Button value="9" onClick={() => handleClick("9")}/>
             <Button value="÷" className="operator" onClick={() => handleClick("/")} />
             <Button value="4" onClick={() => handleClick("4")}/>
            <Button value="5" onClick={() => handleClick("5")}/>
            <Button value="6" onClick={() => handleClick("6")}/>
            <Button value="*" className="operator" onClick={() => handleClick("*")} />
           <Button value="1" onClick={() => handleClick("1")}/>
            <Button value="2" onClick={() => handleClick("2")}/>
            <Button value="3" onClick={() => handleClick("3")} /><Button value="-" className="operator" onClick={() => handleClick("-")} />
           
            <Button value="x" />
            <Button value="0" onClick={() => handleClick("0")}/>
            <Button value="." onClick={() => handleClick(".")} />
            <Button value="+" className="operator" onClick={() => handleClick("+")} />
            <Button value="=" className="equal" onClick={() => handleClick("=")} />
            
            
        </div>
        </div>
        </div>
    </div>
    <Footer />
    </div>
    );
}
export default App;