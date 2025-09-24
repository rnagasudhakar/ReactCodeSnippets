import "./App.css";
import * as React from "react";

function App() {
  const [searchInput, setSearchInput] = React.useState("");
  const [items, setItems] = React.useState([]);
  const [pageNumber, setPageNumber] = React.useState(1);
  const observer = React.useRef();

  const lastElement = (node) => {
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setPageNumber((pageNumber) => pageNumber + 1);
      }
    });

    if (node) observer.current.unobserve(node);
  };

  const debounce = (fn, delay) => {
    let timerId;
    return (...args) => {
      if (timerId) clearTimeout(timerId);
      timerId = setTimeout(() => fn(...args), delay);
    };
  };

  React.useEffect(() => {
    setItems([]);
    setPageNumber(1);
  }, [searchInput]);

  const makeApiCall = async (param, pageNumber = 1) => {
    const url = `http://openlibrary.org/search.json?title=${param}&page=${pageNumber}`;
    try {
      const data = await fetch(url);
      const response = await data.json();
      setItems((prevItems) => [...prevItems, ...response.docs]);
    } catch (err) {
      console.error(err);
    }
  };

  const debouncedData = React.useCallback(debounce(makeApiCall, 2000), []);

  React.useEffect(() => {
    if (searchInput) {
      debouncedData(searchInput, pageNumber);
    }
  }, [debouncedData, pageNumber, searchInput]);

  const onChangeHandler = (e) => {
    setSearchInput(e.target.value);
  };

  return (
    <div className="appContainer">
      <h2>Please search here</h2>
      <div className="inputcontainer">
        <input
          placeholder="Please enter here"
          onChange={onChangeHandler}
        ></input>
      </div>
      <div className="contentContainer">
        {items.map((item, index) => {
          if (items.length - 1 === index) {
            return (
              <div className="content" key={item.key} ref={lastElement}>
                {item.title}
              </div>
            );
          }
          return (
            <div className="content" key={item.key}>
              {item.title}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;
