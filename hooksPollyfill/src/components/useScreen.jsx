import * as React from "react";

export const useScreen = (elementRef) => {
  const [isElementOnScreen, setIsElementOnScreen] = React.useState(false);

  React.useEffect(() => {
    const elementObserver = new IntersectionObserver(
      ([enteries]) => {
        setIsElementOnScreen(enteries.isIntersecting);
      },
      {
        threshold: 1.0,
      }
    );

    elementObserver.observe(elementRef.current);
    return () => {
      elementObserver.disconnect();
    };
  }, [elementRef]);

  return isElementOnScreen;
};
