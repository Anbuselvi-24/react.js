import { useState } from "react"
const LoginTaskForm=()=>{
    const[username, setUsername] = useState("")
    const[password, setPassword] = useState("")
return(
    <>
    <form>
        <label>Username</label>
        <input type="text" value={username} placeholder="Enter Your Name" onChange={(e)=>setUsername(e.target.value)}/>
        <br/>
        <label>Password</label>
        <input type="password" value={password} placeholder="Enter Your Password" onChange={(e)=>setPassword(e.target.value)}/>
        <br/>
        <button type="submit">Login</button>
        {login && `Welcome ${username}`}
    </form>
    </>
)
}
export default LoginTaskForm;