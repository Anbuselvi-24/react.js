import React, { useState } from "react";
function WeatherApp() {
  const [temp, setTemp] = useState(30); 
const weather = temp > 30 ? "hot" : "cold";
return (
    <div>
      <h2>Weather App</h2>
      <h3>
        Temperature: {temp}°C — {weather === "hot" ? "Hot" : "Cold"}
      </h3>
            {weather === "hot" ? (
        <img src="hot.jpeg" alt="Hot" width="120" height="120" />
      ) : (
        <img src="cold.jpeg" alt="Cold" width="120" height="120" />
      )}
<br />
      <button onClick={() =>setTemp(temp + 1)}>Increase Temp</button>
      <button onClick={() =>setTemp(temp - 1)}>Decrease Temp</button>
    </div>
  );
}
export default WeatherApp;

