import "./App.css";
import { Modal } from "./components/Modal";

const ModalContent = () => {
  return (
    <div className="contentContainer">
      <span>Sudhakar</span>
    </div>
  );
};

function App() {
  return (
    <div className="container">
      <h1>Modal </h1>
      <Modal children={<ModalContent />} closeButton={true}></Modal>
    </div>
  );
}

export default App;
