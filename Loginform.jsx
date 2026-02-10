import {useState} from "react";
const Loginform = ()=>{
 const [isLogin, setIsLogin] = useState(false)
 function handlelogin(){
 setIsLogin(!isLogin);
 }
    return(
        <div className="Loginform">
         <h2>
        {isLogin? <p>You are Welcome</p> : <p>Please Login</p>}
        </h2>
        <h1><button onClick={handlelogin}>{isLogin? "logout" : "login"}</button></h1>
        </div>
    )
}
export default Loginform;