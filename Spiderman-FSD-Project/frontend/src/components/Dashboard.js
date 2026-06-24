import React, { useEffect, useState } from "react";

function Dashboard({ role, token }) {
  const [count, setCount] = useState(null);

  useEffect(() => {
    if (role === "admin") {
      fetch("http://localhost:3001/count", {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => res.json())
        .then(data => setCount(data.memberCount));
    }
  }, [role, token]);

  return (
    <div>
      <h2>Welcome {role}</h2>
      {role === "admin" && <p>Member Count: {count}</p>}
    </div>
  );
}

export default Dashboard;
