import * as React from "react";

export function Form() {
  const [value, setValue] = React.useState(0);

  const [isCounter, setIsCounter] = React.useState(false);

  const timerId = React.useRef();

  React.useEffect(() => {
    console.log(isCounter);
    if (isCounter) {
      timerId.current = setInterval(() => {
        setValue((value) => value + 1);
      }, 1000);
      return () => {
        clearInterval(timerId.current);
      };
    }
  }, [isCounter]);

  return (
    <div>
      <h1>{value}</h1>
      <button
        onClick={() => {
          setIsCounter(true);
        }}
      >
        Start
      </button>
      <button
        onClick={() => {
          setIsCounter(false);
        }}
      >
        Stop
      </button>
    </div>
  );
}
