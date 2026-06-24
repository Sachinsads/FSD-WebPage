import React, { useState } from "react";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import Dashboard from "./components/Dashboard";

function App() {
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);
  const [isRegistering, setIsRegistering] = useState(false);

  const handleRegister = async (username, password, role) => {
    const res = await fetch("http://localhost:3001/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password, role })
    });
    if (res.ok) {
      alert("Registration successful! Now you can Login.");
      setIsRegistering(false);
    } else {
      alert("Registration failed!");
    }
  };

  const handleLogin = async (username, password) => {
    const res = await fetch("http://localhost:3001/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (data.token) {
      setToken(data.token);
      setRole(data.role);
    } else {
      alert("Invalid username or password!");
    }
  };

  return (
    <div style={{ backgroundColor: "#d32f2f", minHeight: "100vh", color: "white", fontFamily: "Arial, sans-serif" }}>
      {!token ? (
        isRegistering ? (
          <RegisterForm onRegister={handleRegister} toggleForm={() => setIsRegistering(false)} />
        ) : (
          <LoginForm onLogin={handleLogin} toggleForm={() => setIsRegistering(true)} />
        )
      ) : (
        <Dashboard role={role} token={token} />
      )}
    </div>
  );
}

export default App;
