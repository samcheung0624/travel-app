import React, { useState } from "react";
import { auth, provider, signInWithPopup, signOut } from "../services/firebase";

function Login() {
  const [user, setUser] = useState(null);

  const handleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      setUser(result.user);
    } catch (error) {
      console.error("登入失敗：", error);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      {!user ? (
        <button onClick={handleLogin}>用 Google 登入</button>
      ) : (
        <div>
          <p>歡迎，{user.displayName}</p>
          <img
            src={user.photoURL}
            alt="頭像"
            style={{ borderRadius: "50%", width: "100px" }}
          />
          <p>Email: {user.email}</p>
          <button onClick={handleLogout}>登出</button>
        </div>
      )}
    </div>
  );
}

export default Login;
