import React from "react";
function PrimaryColor({ colors }) {
  return (
    <div>
      <h3>
        Primary colors are:{" "}
        {colors.map((color, index) => (
          <span key={index}>
            {color}
            {index < colors.length - 1 ? "," : ""}
          </span>
        ))}
      </h3>
    </div>
  );
}
export default PrimaryColor;