import "./App.css";
import { SelectableGrid } from "./components/SelectableGrid";

function App() {
  return (
    <div className="appContainer">
      <h1>Selectable Grid</h1>
      <SelectableGrid numberofRows={10} numberOfColumns={15}></SelectableGrid>
    </div>
  );
}

export default App;
