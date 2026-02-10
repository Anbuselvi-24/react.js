import React from "react";
function StudentList(){
    let students = ['Anbu', 'Puni', 'Kani']
    return(
        <div className="studentList">
<ul style={{listStyle:"none"}}>
  {students.map((student,index)=>(
    <li key={index}>{index}{student}</li>
  ))}  
</ul>
    </div>
        )
}
export default StudentList;
{/* <li>Anbu</li>
      <li>Puni</li>
        <li>Kani</li> */}
        
