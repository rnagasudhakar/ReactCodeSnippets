import "./AnimateBar.css";
import * as React from "react";

export const AnimateBar = ({
  animateProgressBar,
  animateProgressBarCallBack,
}) => {
  const [progressBarWidth, setProgressBarWidth] = React.useState(0);
  const [isCompleted, setIsCompleted] = React.useState(false);

  React.useEffect(() => {
    if (isCompleted) {
      return;
    }

    if (animateProgressBar) {
      setProgressBarWidth(500);

      const timerId = setTimeout(() => {
        setIsCompleted(true);
        animateProgressBarCallBack();
      }, 3000);

      return () => {
        clearTimeout(timerId);
      };
    }
  }, [animateProgressBar, animateProgressBarCallBack, isCompleted]);

  return (
    <div className="boxContainer">
      <div
        className="progressBar"
        style={{ width: `${progressBarWidth}px` }}
      ></div>
    </div>
  );
};

export const AnimateMultipleBars = () => {
  const [count, setCount] = React.useState(0);
  const [animatingIndex, setAnimatingIndex] = React.useState(0);

  const handleAnimationComplete = React.useCallback(() => {
    setAnimatingIndex((prevIndex) => prevIndex + 1);
  }, []);

  return (
    <div className="animateBarContainer">
      {Array.from({ length: count }).map((_data, index) => {
        return (
          <AnimateBar
            animateProgressBar={index === animatingIndex}
            key={index}
            animateProgressBarCallBack={handleAnimationComplete}
          ></AnimateBar>
        );
      })}
      <button
        onClick={() => {
          setCount((prev) => prev + 1);
        }}
      >
        Add Animation
      </button>
    </div>
  );
};
