import React, { useState } from "react";
function Toggle({ name }) {
  const [isPresent, setIsPresent] = useState(true);
  const toggleAttendance = () => {
    setIsPresent(!isPresent);
  };
  return (
    <div>
      {name}
      <p>Student Attendance: {isPresent ? "Present" : "Absent"}</p>
      <button onClick={toggleAttendance}style={{
                backgroundColor:(isPresent) ? "green" : "red"}}>{(isPresent)? "present" : "absent"} 
      </button>
    </div>
  );
}
export default Toggle;
