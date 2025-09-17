import React, { useState } from 'react';
import './Calculator.css';

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputNumber = (num) => {
    if (waitingForOperand) {
      setDisplay(String(num));
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '*':
        return firstValue * secondValue;
      case '/':
        return firstValue / secondValue;
      case '=':
        return secondValue;
      default:
        return secondValue;
    }
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  return (
    <div className="calculator">
      <div className="calculator-display">
        <div className="display-value">{display}</div>
      </div>
      
      <div className="calculator-keypad">
        <div className="function-keys">
          <button className="key-clear" onClick={clear}>AC</button>
          <button className="key-sign">±</button>
          <button className="key-percent">%</button>
        </div>
        
        <div className="digit-keys">
          <button className="key-7" onClick={() => inputNumber(7)}>7</button>
          <button className="key-8" onClick={() => inputNumber(8)}>8</button>
          <button className="key-9" onClick={() => inputNumber(9)}>9</button>
          <button className="key-4" onClick={() => inputNumber(4)}>4</button>
          <button className="key-5" onClick={() => inputNumber(5)}>5</button>
          <button className="key-6" onClick={() => inputNumber(6)}>6</button>
          <button className="key-1" onClick={() => inputNumber(1)}>1</button>
          <button className="key-2" onClick={() => inputNumber(2)}>2</button>
          <button className="key-3" onClick={() => inputNumber(3)}>3</button>
          <button className="key-0" onClick={() => inputNumber(0)}>0</button>
          <button className="key-dot" onClick={inputDecimal}>.</button>
          <button className="key-equals" onClick={handleEquals}>=</button>
        </div>
        
        <div className="operator-keys">
          <button className="key-divide" onClick={() => performOperation('/')}>÷</button>
          <button className="key-multiply" onClick={() => performOperation('*')}>×</button>
          <button className="key-subtract" onClick={() => performOperation('-')}>−</button>
          <button className="key-add" onClick={() => performOperation('+')}>+</button>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
