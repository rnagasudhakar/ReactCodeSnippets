import * as React from "react";
import "./App.css";
import { ToDoList } from "./Components/ToDoList";
function App() {
  return (
    <div className="appContainer">
      <h1>To do App</h1>
      <ToDoList></ToDoList>
    </div>
  );
}

export default App;
