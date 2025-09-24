import "../App.css";
export const SelectableGrid = ({ numberofRows, numberOfColumns }) => {
  const gridContainer = new Array(numberofRows).fill(null);
  const gridContainerColumn = new Array(numberOfColumns).fill(null);
  return (
    <div className="selectableGridContainer">
      {gridContainer.map((_, index1) => {
        return (
          <div className="rowContainer">
            <div className="columnParentContainer">
              {gridContainerColumn.map((_, index2) => {
                return (
                  <div className="columnContainer">
                    <span>{numberOfColumns * index1 + index2 + 1}</span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
