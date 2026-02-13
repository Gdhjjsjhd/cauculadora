import { useEffect, useState } from "react";
import "./App.css";


function App(){
    const [input, setInput] = useState("");

    const handleClick = (value) => {
        setInput((prevInput) => prevInput + value);
    }

    const handleCalculate = () => {
        setInput(eval(input).toString());
    }

    const handleClear = () => {
        setInput("");
    }

    return(
        <div className="cauculadora-container">
            <div>
                <input type="text"  className="calculadora-input"  value={input} readOnly/>
                <div className="botoes">
                    <button className="botao" onClick={() => handleClick("1")}>1</button>
                    <button className="botao" onClick={() => handleClick("2")}>2</button>
                    <button className="botao" onClick={() => handleClick("3")}>3</button>
                    <button className="botao" onClick={() => handleClick("4")}>4</button>
                </div>
                <div className="botoes">
                    <button className="botao" onClick={() => handleClick("5")}>5</button>
                    <button className="botao" onClick={() => handleClick("6")}>6</button>
                    <button className="botao" onClick={() => handleClick("7")}>7</button>
                    <button className="botao" onClick={() => handleClick("8")}>8</button>
                </div>
                <div className="botoes">
                    <button className="botao" onClick={() => handleClick("9")}>9</button>
                    <button className="botao-zero" onClick={() => handleClick("0")}>0</button>
                    <button className="botao" onClick={handleClear}>C</button>
                    <button className="botao" onClick={handleCalculate}>=</button>               
                </div>
                <div className="botoes">
                    <button className="botao-funcao" onClick={() => handleClick("+")}>+</button>
                    <button className="botao-funcao" onClick={() => handleClick("-")}>-</button>
                    <button className="botao-funcao" onClick={() => handleClick("*")}>*</button>
                    <button className="botao-funcao" onClick={() => handleClick("/")}>/</button>
                </div>
            </div>
        </div>
    )
}

export default App;