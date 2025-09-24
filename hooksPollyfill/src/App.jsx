import React from "react";
import "./App.css";
import { OverLappingCircle } from "./components/OverLappingCircle";
import { usePrevious } from "./components/UsePrevious";
import { useResponsive } from "./components/useResponsive";
import { useOutSideClick } from "./components/useOutSideClick";
import { useToggle } from "./components/useToggle";

function App() {
  const [currentValue, toggleValue] = useToggle(["a", "b", "c", "d"], 2);

  return (
    <div className="container">
      <h2>
        <button onClick={toggleValue}> "currentValue" : {currentValue}</button>
      </h2>
    </div>
  );
}

export default App;
