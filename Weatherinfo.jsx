import React from "react";
function Weatherinfo({ city, temp }) {
  return (
    <div>
      <h2>Weather Info</h2>
      <p>
        {`Current temperature in ${city} is ${temp}°C`}
      </p>
    </div>
  );
}
export default Weatherinfo;
