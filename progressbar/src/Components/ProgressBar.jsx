import "../App.css";
import * as React from "react";

export const ProgressBar = () => {
  const [width, setWidth] = React.useState(0);

  const decreaseWidth = () => {
    if (width === 0) {
      return;
    }

    setWidth((prev) => {
      return prev - 10;
    });
  };

  const increaseWidth = () => {
    if (width === 100) {
      return;
    }
    setWidth((prev) => {
      return prev + 10;
    });
  };

  return (
    <div className="progressBarContainer">
      <div className="progressBar">
        <div
          className="progressBarAbsolute"
          style={{
            width: `${width}%`, // this will again recalculate and repaint
            // if we use transform : translateX(%) it will not repaint and recalculate just with help of gpu it will update
            transition: "width 1s ease-in",
            backgroundColor:
              width < 40 ? "red" : width < 70 ? "orange" : "green",
          }}
        ></div>
        <span>{width}%</span>
      </div>

      <div className="buttonContainer">
        <button onClick={decreaseWidth}>-10%</button>
        <button onClick={increaseWidth}>+10%</button>
      </div>
    </div>
  );
};
