import * as React from "react";

export const useResponsive = () => {
  const [screenValues, setScreenValues] = React.useState({
    android: 1,
    tablet: 0,
    website: 0,
  });

  console.log(screenValues);

  React.useEffect(() => {
    window.addEventListener("resize", updateWidth);
    return () => {
      window.removeEventListener("resize", updateWidth);
    };
  });

  function updateWidth() {
    console.log(window.innerWidth);
    if (window.innerWidth >= 800 && screenValues.website === 0) {
      setScreenValues((prev) => {
        return {
          ...prev,
          android: 0,
          tablet: 0,
          website: 1,
        };
      });
    } else if (
      window.innerWidth >= 360 &&
      window.innerWidth < 800 &&
      screenValues.tablet === 0
    ) {
      setScreenValues((prev) => {
        return {
          ...prev,
          android: 0,
          tablet: 1,
          website: 0,
        };
      });
    } else if (window.innerWidth < 360 && screenValues.android === 0) {
      setScreenValues((prev) => {
        return {
          ...prev,
          android: 1,
          tablet: 0,
          website: 0,
        };
      });
    }
  }

  return screenValues;
};
