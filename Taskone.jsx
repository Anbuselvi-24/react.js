import { useState } from "react";
function Taskone() {
    const[isLogin, setIsLogin]= useState(false);
    function Togglestate() {
        setIsLogin(!isLogin);
    }
return(
    <div>
        <h1>Hide and Show</h1>
{isLogin ? <p>You are Welcome</p> : <p>Please Log in</p>}
        <button onClick={Togglestate}>
        {isLogin? "logout" : "login"}</button>
    </div>
);
}
export default Taskone;
