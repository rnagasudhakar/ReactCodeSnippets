import "./App.css";
import * as React from "react";

const contentInfo = ["Customer Info", "Shipping Info", "Payment", "Delivered"];

function App() {
  const [position, setPosition] = React.useState(0);

  const _renderCirclesWithLine = () => {
    const circles = Array.from({ length: 3 });
    return (
      <div className="lineWithCircleContainer">
        <div className="lineWithCircle">
          {circles.map((_, index) => {
            return (
              <div className="lineWithCircle">
                <div>
                  <div
                    className="circle"
                    style={{
                      backgroundColor:
                        index === position
                          ? "blue"
                          : index < position
                          ? "green"
                          : "grey",
                    }}
                  >
                    {index + 1}
                  </div>
                  <div className="contentInfo">{contentInfo[index]}</div>
                </div>
                {
                  <div
                    className="line"
                    style={{
                      backgroundColor: index < position ? "green" : "grey",
                    }}
                  ></div>
                }
              </div>
            );
          })}
        </div>
        <div>
          <div
            className="circle"
            style={{
              backgroundColor: 3 === position ? "green" : "grey",
            }}
          >
            4
          </div>
          <div className="contentInfo">{contentInfo[3]}</div>
        </div>
      </div>
    );
  };

  const _handleClick = () => {
    setPosition(position + 1);
  };

  const message =
    position !== 3
      ? "Enter your shipping adress"
      : "Your order has been delivered";

  return (
    <div className="container">
      <div className="title">CheckOut</div>
      {_renderCirclesWithLine()}
      <div className="shippingAddress">{message}</div>
      <div className="buttonContainer">
        {position !== 3 ? (
          <button className="button" onClick={_handleClick}>
            Next
          </button>
        ) : null}
      </div>
    </div>
  );
}

export default App;
