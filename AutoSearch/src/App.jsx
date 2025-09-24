import { useState, useCallback } from "react";
import "./App.css";
import { SearchBar } from "../Components/SearchBar";

function App() {
  const [suggestionList, setSuggestionList] = useState([]);

  function parseJsonData(jsonData) {
    const finalData = jsonData.map((item) => {
      return item.word;
    });
    setSuggestionList(finalData);
  }

  const fetchData = useCallback(async (query) => {
    if (query.length === 0) {
      setSuggestionList([]);
      return;
    }
    try {
      const data = await fetch(`https://api.datamuse.com/sug?s=${query}`);
      const jsonData = await data.json();
      parseJsonData(jsonData);
    } catch (e) {
      console.error(e);
    }
  }, []);

  function debounce(callback, delay) {
    let timerId;
    return function (...args) {
      if (timerId) {
        clearTimeout(timerId);
      }
      timerId = setTimeout(() => {
        callback(...args);
      }, delay);
    };
  }

  const debouncedFunction = debounce(fetchData, 400);

  return (
    <div className="AppContainer">
      <h1>Auto Complete Search bar</h1>
      <SearchBar
        suggestionList={suggestionList}
        fetchData={debouncedFunction}
      ></SearchBar>
    </div>
  );
}

export default App;
