import { useEffect , useState } from "react";
function StateTask(){
    const[firstName, setFirstName]=useState("")
    const[lastName, setLastName]=useState("")
    const[fullName, setFullName]=useState(false)
     useEffect(()=>{
    console.log(`${firstName} ${lastName}`)
 },[firstName,lastName])
 const handlesubmit=()=>{
    setFullName(true)
 }
    return(
        <>
        <label>FirstName</label>
        <input type="text" value={firstName} placeholder="Enter Your FirstName" onChange={(e)=> setFirstName(e.target.value)}/>
        <br/>
        <label>LastName</label>
        <input type="text" value={lastName} placeholder="Enter Your LastName" onChange={(e)=> setLastName(e.target.value)}/>
       <button onClick={handlesubmit}>Submit</button>
       <br/>
       {fullName && (<p> {firstName} {lastName}</p>)}
        </>
    );
}
export default StateTask;