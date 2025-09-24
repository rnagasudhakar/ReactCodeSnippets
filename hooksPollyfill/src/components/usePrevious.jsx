import * as React from "react";

export const usePrevious = (value) => {
  const ref = React.useRef();

  const previous = ref.current;

  ref.current = value;

  return previous;
};
