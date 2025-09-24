import * as React from "react";
import "./SearchBar.css";

export const SearchBar = ({ suggestionList, fetchData }) => {
  const [input, setInput] = React.useState("");
  const [showSuggestions, setShowSuggestions] = React.useState(false);

  const searchBarContainerRef = React.useRef();

  React.useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        searchBarContainerRef?.current &&
        !searchBarContainerRef.current.contains(e.target)
      ) {
        setShowSuggestions(false);
      } else {
        setShowSuggestions(true);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleChange = (e) => {
    setInput(e.target.value);
    fetchData(e.target.value);
    setShowSuggestions(true);
  };

  return (
    <div className="searchBarContainer" ref={searchBarContainerRef}>
      <input
        type="search"
        value={input}
        onChange={handleChange}
        placeholder="trending"
        className="searchInput"
      ></input>
      <div className="suggestionItemContainer">
        {showSuggestions &&
          suggestionList.map((suggestions) => {
            return (
              <div
                className="suggestionItem"
                onClick={() => {
                  setInput(suggestions);
                  fetchData(suggestions);
                }}
                key={suggestions}
              >
                {suggestions}
              </div>
            );
          })}
      </div>
    </div>
  );
};
