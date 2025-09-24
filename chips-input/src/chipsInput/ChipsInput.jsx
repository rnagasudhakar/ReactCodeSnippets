import "../App.css";
import React from "react";
export const ChipsInput = () => {
  const [chips, setChips] = React.useState([]);
  const [currentInput, setCurrentInput] = React.useState("");

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      if (currentInput.trim().length === 0) {
        return;
      }
      setChips((prev) => {
        return [
          ...prev,
          {
            value: currentInput,
            id: Date.now(),
          },
        ];
      });
      setCurrentInput("");
    }
  };

  const removeChipItem = (e, id) => {
    setChips((prev) => {
      const fileredChip = prev.filter((chip) => {
        return chip.id !== id;
      });
      return fileredChip;
    });
  };

  return (
    <div className="chipsInputContainer">
      <input
        type="text"
        placeholder="Type a chip and press tag"
        onChange={(e) => {
          setCurrentInput(e.target.value);
        }}
        onKeyDown={handleKeyDown}
        value={currentInput}
      ></input>
      <div className="chips">
        {chips.map((chip) => {
          return (
            <div key={chip.id} className="chipInput">
              <span className="chipInputValue">{chip.value}</span>
              <span
                className="chipCross"
                onClick={(e) => {
                  removeChipItem(e, chip.id);
                }}
              >
                x
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
