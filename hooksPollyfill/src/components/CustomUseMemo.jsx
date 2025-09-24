import * as React from "react";
export const CustomUseMemo = (callback, dependencies) => {
  const cachedValue = React.useRef(null);

  React.useEffect(() => {
    return () => {
      cachedValue.current = null;
    };
  }, []);

  let hasDependenciesChanged = false;
  if (cachedValue.current) {
    if (cachedValue.current.dependencies.length !== dependencies.length) {
      hasDependenciesChanged = true;
    } else {
      for (let i = 0; i < cachedValue.current.dependencies.length; i++) {
        if (dependencies[i] !== cachedValue.current.dependencies[i]) {
          hasDependenciesChanged = true;
          break;
        }
      }
    }
  }

  if (!cachedValue.current || hasDependenciesChanged) {
    const newValue = callback();
    cachedValue.current = {
      value: newValue,
      dependencies: dependencies,
    };
  }
  return cachedValue.current.value;
};
