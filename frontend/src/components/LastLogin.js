import React, { useEffect, useState } from "react";

const LastLogin = () => {
  const [lastLogin, setLastLogin] = useState("");

  useEffect(() => {
    // Get previous login time from localStorage
    const previousLogin = localStorage.getItem("lastLoginTime");

    if (previousLogin) {
      setLastLogin(previousLogin);
    } else {
      setLastLogin("This is your first login!");
    }

    // Save current login time
    const currentLogin = new Date().toLocaleString();
    localStorage.setItem("lastLoginTime", currentLogin);
  }, []);

  return (
    <div style={{ padding: "20px", background: "#eee", borderRadius: "10px" }}>
      <h3>Last Login</h3>
      <p>{lastLogin}</p>
    </div>
  );
};

export default LastLogin;
