import React, { useState } from "react";
import "./App.css";

// Display Component Function
function Display({ value }) {
  return (
    <input
      className="display"
      type="text"
      value={value}
      disabled
    />
  );
}

// Button Component Function
function Button({ label, className = "", onClick }) {
  return (
    <button className={className} onClick={() => onClick(label)}>
      {label}
    </button>
  );
}

export default function App() {
  const [displayValue, setDisplayValue] = useState("10 Things That Require Zero Talent");

  const handleButtonClick = (label) => {
    let message = "";

    switch (label) {
      case "1":
        message = "Being On Time";
        break;
      case "2":
        message = "Making An Effort";
        break;
      case "3":
        message = "Being High Energy";
        break;
      case "4":
        message = "Having A Positive Attitude";
        break;
      case "5":
        message = "Being Passionate";
        break;
      case "6":
        message = "Using Good Body Language";
        break;
      case "7":
        message = "Being Coachable";
        break;
      case "8":
        message = "Doing A Little Extra";
        break;
      case "9":
        message = "Being Prepared";
        break;
      case "0":
        message = "Having A Strong Work Ethic";
        break;
      case "NAME":
        message = "JOHN VICTOR SALAC";
        break;
      case "SUBJ":
        message = "C-PCIT9";
        break;
      default:
        message = "";
    }

    setDisplayValue(message);
  };

  return (
    <div className="container">
      <div className="calculator">
        <h1 className="header">JOHN VICTOR SALAC - IT3A</h1>
        <Display value={displayValue} />
        <div className="buttons">
          <Button label="7" onClick={handleButtonClick} />
          <Button label="8" onClick={handleButtonClick} />
          <Button label="9" onClick={handleButtonClick} />

          <Button label="4" onClick={handleButtonClick} />
          <Button label="5" onClick={handleButtonClick} />
          <Button label="6" onClick={handleButtonClick} />

          <Button label="1" onClick={handleButtonClick} />
          <Button label="2" onClick={handleButtonClick} />
          <Button label="3" onClick={handleButtonClick} />

          <Button label="NAME" onClick={handleButtonClick} />
          <Button label="0" onClick={handleButtonClick} />
          <Button label="SUBJ" onClick={handleButtonClick} />
        </div>
      </div>
    </div>
  );
}
