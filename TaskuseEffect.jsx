import { useEffect, useState } from "react";
const TaskuseEffect = () => {
  const [isLogin, setIsLogin] = useState(false);
 useEffect(() => {
    console.log("You are logged in");
    alert("The Page is loaded");
  }, []);
  useEffect(() => {
    if (isLogin) {
      alert("isLogin is true --> You are logged in");
    } else {
      alert("isLogin is false --> You are not logged in");
    }
  }, [isLogin]);
return (
    <>
      <h3>{isLogin ? "You are logged in" : "You are not logged in"}</h3>
      <button onClick={() => setIsLogin(true)}>Click to Login</button>
    </>
  );
};
export default TaskuseEffect;
