import React, { useState } from "react";
function ToggleButton() {
  const [mode, setMode] = useState("Light Mode");
  function toggleMode() {
    setMode(mode === "Light Mode" ? "Dark Mode" : "Light Mode");
  }
  const styles = {
    backgroundColor: mode === "Light Mode" ? "white" : "black",
    color: mode === "Light Mode" ? "black" : "white",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    transition: "all 0.3s ease",
  };
return (
    <div style={styles}>
      <h2>{mode}</h2>
      <button onClick={toggleMode}>
        Toggle Mode
      </button>
    </div>
  );
}
export default ToggleButton;
