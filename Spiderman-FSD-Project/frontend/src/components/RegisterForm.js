import React, { useState } from "react";

function RegisterForm({ onRegister, toggleForm }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("member");

  return (
    <div style={{ textAlign: "center", paddingTop: "80px" }}>
      <div className="glass-card">
        <h2>JOIN THE WEB</h2>
        <form onSubmit={(e) => { e.preventDefault(); onRegister(username, password, role); }}>
          <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="member">Member</option>
            <option value="admin">Admin</option>
          </select>
          <button type="submit">Become a Hero 🕷️</button>
          <p onClick={toggleForm} className="link-text">Back to Login</p>
        </form>
      </div>
    </div>
  );
}

export default RegisterForm;
