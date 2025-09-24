import * as React from "react";
import styled from "styled-components";

const Container = styled.div`
  width: 100%;
`;

const Button = styled.button`
  padding: 10px;
  color: black;
  font-size: 12px;
  margin: 20px;
`;

const ButtonContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
`;

const CountContainer = styled.div`
  display: flex;
  font-size: 30px;
  color: black;
  line-height: 22px;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  margin: 20px;
`;
export default function AutoIncrementor() {
  const [count, setCount] = React.useState(0);
  const timer = React.useRef();

  const handleClick = (actionType) => {
    if (actionType === "pause") {
      timer.current && clearInterval(timer.current);
      return;
    }
    timer.current = setInterval(() => {
      setCount((count) => count + 1);
    }, 1000);
  };

  return (
    <Container>
      <CountContainer>{count}</CountContainer>
      <ButtonContainer>
        <Button
          onClick={() => {
            handleClick("increment");
          }}
        >
          Resume
        </Button>
        <Button
          onClick={() => {
            handleClick("pause");
          }}
        >
          Pause
        </Button>
      </ButtonContainer>
    </Container>
  );
}
