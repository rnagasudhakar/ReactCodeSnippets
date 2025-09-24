import "./App.css";
import { NestedCheckBox } from "./components/NestedCheckBox";

function App() {
  const CheckboxesData = [
    {
      id: 1,
      label: "Fruits",
      checked: false,
      children: [
        { id: 2, label: "Apple", checked: false },
        { id: 3, label: "Banana", checked: false },
        {
          id: 4,
          label: "Citrus",
          checked: false,
          children: [
            { id: 5, label: "Orange", checked: false },
            { id: 6, label: "Lemon", checked: false },
          ],
        },
      ],
    },
    {
      id: 7,
      label: "Vegetables",
      checked: false,
      children: [
        { id: 8, label: "Carrot", checked: false },
        { id: 9, label: "Broccoli", checked: false },
      ],
    },
  ];

  return (
    <div className="appContainer">
      <h1>Nested Check Box</h1>
      <NestedCheckBox checkBoxData={CheckboxesData}></NestedCheckBox>
    </div>
  );
}

export default App;
