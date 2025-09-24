import { useState } from "react";
import "../App.css";
import { useMemo } from "react";

export const OverLappingCircle = () => {
  const [cirlceCordinates, setCircleCordinates] = useState([]);
  console.log(cirlceCordinates);

  const colorConstants = useMemo(() => {
    return ["red", "green", "brown", "yellow", "blue"];
  }, []);

  // random color
  // color value can be of 6 length
  // Each char can be 0 to 9 A to F
  // we can attach event listener directly to document in useEffect
  // if want to use break use normal for loop onlu

  const drawCircle = (xVal, yVal, colorValue) => {
    return (
      <div
        style={{ left: xVal, top: yVal, backgroundColor: colorValue }}
        className="circle"
      ></div>
    );
  };

  return (
    <div
      onClick={(e) => {
        const xVal = e.clientX;
        const yVal = e.clientY;
        const leftX = xVal - 100;
        const rightX = xVal + 100;
        const overLappedColors = [];
        cirlceCordinates.forEach((circlevalues) => {
          let currentLeft = circlevalues.x;
          let currentRight = circlevalues.x + 200;
          if (leftX >= currentRight || rightX <= currentLeft) {
            // no op
          } else {
            overLappedColors.push(circlevalues.color);
          }
        });
        let colorValue;
        if (overLappedColors.length == 0) {
          colorValue = "red";
        } else {
          colorConstants.forEach((color) => {
            if (overLappedColors.includes(color)) {
              // noop
            } else {
              colorValue = color;
            }
          });
        }
        setCircleCordinates((prev) => {
          return [...prev, { x: xVal - 100, y: yVal - 200, color: colorValue }];
        });
      }}
      className="overLappingContainer"
    >
      {cirlceCordinates.map((circleValues) => {
        return drawCircle(circleValues.x, circleValues.y, circleValues.color);
      })}
    </div>
  );
};
