import { useEffect, useState } from "react";
const SideEffect=() =>{
    const[name,setName] = useState()
    const[email,setEmail] = useState()
    // useEffect(()=>{
    //     console.log("I am here every render")
    // });
    // useEffect(()=>{
    //     console.log("I am here initially render")
    // },[]);
    // useEffect(()=>{
    //     console.log("I am run only when state change in dependancy array")
    // },[name]);
    useEffect(()=>{
        console.log("I am here every render")
    },[name,email]);
    return(
        <>
        {name}
        {email}
        <button onClick={()=> setName("Raju")}>Change Name</button>
         <button onClick={()=> setEmail(`${name}@gmail.com`)}>Change Mail</button>
        </>
    );
}
export default SideEffect;