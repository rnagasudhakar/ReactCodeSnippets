import * as React from "react";

export const useOutSideClick = (ref, callback) => {
  const [hasClickedOutSide, setHasClickedOutside] = React.useState(false);

  const handleClick = React.useCallback(
    (e) => {
      if (!ref?.current) return;

      const isOutside = !ref.current.contains(e.target);

      if (isOutside) {
        setHasClickedOutside(true);
        callback?.();
      } else {
        setHasClickedOutside(false);
      }
    },
    [ref, callback]
  );

  React.useEffect(() => {
    if (!ref?.current) return;

    document.addEventListener("mousedown", handleClick);
    return () => {
      document.removeEventListener("mousedown", handleClick);
    };
  }, [handleClick, ref]);

  return hasClickedOutSide;
};
