import logo from "./logo.svg";
import * as React from "react";
import "./App.css";
import { quizData } from "./Mock/Questions.tsx";

function App() {
  const [presentQuestion, setPresentQuestion] = React.useState(0);

  const [score, updateScore] = React.useState(0);

  const checkResults = (option, questionNumber) => {
    if (option === quizData[questionNumber].answer) {
      updateScore(score + 1);
    }
  };

  const renderOptions = (startIndex, endIndex) => {
    return quizData[presentQuestion].options
      .filter((_, index) => {
        return index >= startIndex && index <= endIndex;
      })
      .map((option, index) => {
        return (
          <button
            onClick={() => {
              setPresentQuestion(presentQuestion + 1);
              checkResults(option, presentQuestion);
            }}
          >
            {option}
          </button>
        );
      });
  };

  if (presentQuestion === 10) {
    return <div>Exam is completed</div>;
  }

  return (
    <div className="appContainer">
      <h2>World Quiz</h2>
      <div className="questionContainer">
        <div className="questionTitle">
          {quizData[presentQuestion].question}
        </div>
        <div className="optionsContainer">
          <div className="firstRowOptions">{renderOptions(0, 1)}</div>
          <div className="secondRowOptions">{renderOptions(2, 3)}</div>
        </div>
      </div>
    </div>
  );
}

export default App;
