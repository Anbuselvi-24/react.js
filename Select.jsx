import { useState } from "react";
function Select() {
  const [ChooseStudent, setChooseStudent] = useState("");
  function handleChange(event) {
    setChooseStudent(event.target.value); 
  }
 return (
    <>
      <h2>Choose Student Name:</h2>
      <select value={ChooseStudent} onChange={handleChange}>
        <option value="Anitha">Anitha</option>
        <option value="Raghul">Raghul</option>
        <option value="Deepak">Deepak</option>
        <option value="Gayathri">Gayathri</option>
      </select>
      <h3>You Selected: {ChooseStudent}</h3>
    </>
  );
}
export default Select;
