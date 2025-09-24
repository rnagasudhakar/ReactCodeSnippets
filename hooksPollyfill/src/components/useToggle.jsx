import * as React from "react";

export const useToggle = (value, currentIndex) => {
  const intialIndex = React.useRef(currentIndex);

  const [updateValue, setUpdateValue] = React.useState(value[currentIndex]);

  const toggleValue = React.useCallback(() => {
    intialIndex.current = (intialIndex.current + 1) % value.length;
    console.log(intialIndex.current);
    setUpdateValue(value[intialIndex.current]);
  }, [value]);

  return [updateValue, toggleValue];
};
