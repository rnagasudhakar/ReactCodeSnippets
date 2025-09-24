import logo from "./logo.svg";
import "./App.css";
import * as React from "react";

function App() {
  const [positions, setPositions] = React.useState([]);
  const [shouldDelete, setShouldDelete] = React.useState(false);

  const onClickHandler = (columnIndex, rowIndex) => {
    if (
      positions.length > 0 &&
      positions.some((position) => {
        return position.x === columnIndex && position.y === rowIndex;
      })
    ) {
      const modifiedPositions = positions.filter((position) => {
        return !(position.x === columnIndex && position.y === rowIndex);
      });
      setPositions(modifiedPositions);
    } else {
      setPositions([...positions, { x: columnIndex, y: rowIndex }]);
    }
  };

  React.useEffect(() => {
    if (positions.length === 9) {
      setShouldDelete(true);
    }
    if (positions.length === 0) {
      setShouldDelete(false);
    }
  }, [positions]);

  React.useEffect(() => {
    if (shouldDelete) {
      const timerId = setTimeout(() => {
        setPositions((prevPositions) => {
          return prevPositions.slice(0, -1);
        });
      }, 1000);

      return () => {
        clearTimeout(timerId);
      };
    }
  }, [positions, shouldDelete]);

  const renderSquareIcons = (columnIndex) => {
    return (
      <div className="rowContainer">
        {Array.from({ length: 3 }).map((_, rowIndex) => {
          const isBackGroundColor = positions.some(
            (position) => position.x === columnIndex && position.y === rowIndex
          );
          return (
            <div
              className="square"
              onClick={() => {
                onClickHandler(columnIndex, rowIndex);
              }}
              style={{ backgroundColor: isBackGroundColor ? "green" : "white" }}
            ></div>
          );
        })}
      </div>
    );
  };

  const renderSquares = () => {
    return (
      <div className="columnContainer">
        {Array.from({ length: 3 }).map((_, index) => {
          return renderSquareIcons(index);
        })}
      </div>
    );
  };

  console.log(positions);
  return (
    <div className="app">
      <div className="squareContainer">{renderSquares()}</div>
    </div>
  );
}

export default App;
