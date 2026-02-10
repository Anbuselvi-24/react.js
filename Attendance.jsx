import {useState} from "react";
function Attendance(){
   // const students = ["Anbu", "Puni", "Kani" , "Varsh"]
   // const [isPresent, setPresent] = useState(true)
    const studentsList=[{
        name: "Anbu",
        isPresent: False
    },
    {
    name: "Puni",
    isPresent: False
}, 
{
    name: "Kani",
    isPresent: False
}, 
{
    name: "Varsh",
    isPresent: False
}
]
const[students, setStudents] = useState(studentsList)
    function handleclick(studentName){
        // setPresent(!isPresent)
        setStudents((value)=>{
            console.log(value)

        })
    }
    return(
        <>
        <ul>
            {
            students.map((student, index) => (
                <>
                <button onClick={handleclick(student.name)} style={{backgroundColor:(student.isPresent)? "green" : "red"}}>{(student.isPresent)? "present" : "absent"}
</button>
            <li key={index}> {student.name} </li>
            
              
                </>))}
 </ul>
</>
    )
}