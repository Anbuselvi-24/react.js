    import {useState} from "react";
    const FormTask =()=>{
    const[username, setUsername]=useState("");
    const[rating, setRating]=useState("");
    const[comments, setComments]=useState("");
    return(
        <>
        <h2>Feedback Form</h2>
        <form>
            <label>Username</label>
            <input type="text" value={username} placeholder="Enter Your Name" onChange={(e)=>setUsername(e.target.value)}/>
            <br />
            <label>Rating</label>
            <input type="number" value={rating} placeholder="Enter Your Rating" onChange={(e)=>setRating(e.target.value)}/>
             <br />
            <label>Comments</label>
            <textarea value={comments}  row="5" column="5" placeholder="Please Share Your Comments" onChange={(e)=>setComments(e.target.value)}/> <br />
     <button type="submit">Submit</button>
        </form>
        </>
     )
     }
    export default FormTask;