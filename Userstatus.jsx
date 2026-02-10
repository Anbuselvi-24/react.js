import React from "react";
function Userstatus({ user }) {
  return (
    <div>
      <h2>User Login Status</h2>
      <p>
        {user.isLoggedIn
          ? `Welcome back, ${user.name}!`
          : "Please login."}
      </p>
    </div>
  );
}
export default Userstatus;
