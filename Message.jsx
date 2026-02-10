import React, { useState } from "react";  
function Message() {
  const [message, setMessage] = useState("Welcome to React!");
  const changeMessage = () => {
    setMessage("You clicked the button!");
  };
  return (
    <div>
      <h2>{message}</h2>
      <button onClick={changeMessage}>Change Message</button>
    </div>
  );
}

export default Message;
