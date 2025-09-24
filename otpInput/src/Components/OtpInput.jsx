import * as React from "react";
export const OtpInput = () => {
  const otpLength = 4;
  const [otpInput, setOtpInput] = React.useState(new Array(otpLength).fill(""));

  const otpInputRef = React.useRef([]);

  const handleChange = (e, index) => {
    const newOtpInput = [...otpInput];
    newOtpInput[index] = e.target.value % 10;
    setOtpInput(newOtpInput);
    if (index < otpLength && otpInputRef.current[index + 1]) {
      otpInputRef.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      setOtpInput((prevOtpInput) => {
        const newOtpInput = [...prevOtpInput];
        if (index === 0) {
          newOtpInput[index] = "";
        } else if (index > 0) {
          newOtpInput[index] = "";
        }
        return newOtpInput;
      });
      otpInputRef?.current?.[index - 1]?.focus();
    }
  };

  return (
    <div className="otpInputContainer">
      {otpInput.map((digit, index) => {
        return (
          <input
            className="singleOtp"
            key={index}
            ref={(ele) => {
              otpInputRef.current[index] = ele;
            }}
            type="text"
            inputMode="numeric"
            onChange={(e) => {
              handleChange(e, index);
            }}
            value={digit}
            onKeyDown={(e) => {
              handleKeyDown(e, index);
            }}
          ></input>
        );
      })}
    </div>
  );
};
