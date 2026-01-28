import { useRef } from "react";
import "./style.css"

const ThemeSwitcher = () => {
  const boxRef = useRef(null);

  const toggleTheme = () => {
    boxRef.current.classList.toggle("dark");
  };

  return (
    <div ref={boxRef} className="box">
      <button onClick={toggleTheme}>Switch Theme</button>
    </div>
  );
};

export default ThemeSwitcher;
