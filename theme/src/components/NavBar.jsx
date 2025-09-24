import { Link } from "react-router-dom";
import { ThemeContext } from "../ThemeContextProvider";
import React from "react";
const NavBar = () => {
  const { theme, setTheme } = React.useContext(ThemeContext);

  return (
    <div className="navBarContainer">
      <div className="navBarLinks">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact-us">Contact Us</Link>
      </div>
      <div className="navBarToggle">
        <div
          className="toggleContainer"
          onClick={() => {
            setTheme(theme === "dark" ? "light" : "dark");
          }}
        >
          <div className="toggleInnerCircle"></div>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
