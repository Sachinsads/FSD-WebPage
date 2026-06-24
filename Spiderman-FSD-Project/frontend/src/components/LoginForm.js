import React, { useState } from "react";

function LoginForm({ onLogin, toggleForm }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(username, password);
  };

  return (
    <div style={{ textAlign: "center", paddingTop: "80px" }}>
      <div className="glass-card">
        <h2>LOGIN</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button type="submit">Suit Up 🕷️</button>
          <p onClick={toggleForm} className="link-text">Don't have an account? Register here</p>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;
