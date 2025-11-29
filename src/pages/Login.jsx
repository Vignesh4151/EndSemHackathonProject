import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState("user");
  const [userId, setUserId] = useState("");
  const [pass, setPass] = useState("");

  const handleLogin = () => {
    const admin = { id: "admin", pass: "admin123" };
    const user = { id: "user", pass: "user123" };

    if (role === "admin" && userId === admin.id && pass === admin.pass) {
      alert("Admin logged in successfully!");
      navigate("/home");
    } else if (role === "user" && userId === user.id && pass === user.pass) {
      alert("User logged in successfully!");
      navigate("/home");
    } else {
      alert("Invalid ID or Password");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>

        <select onChange={(e) => setRole(e.target.value)}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <input
          type="text"
          placeholder="Enter User ID"
          onChange={(e) => setUserId(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPass(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>

        <p>
          New user? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}
