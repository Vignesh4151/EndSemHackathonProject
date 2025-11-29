import React from "react";
import "./Register.css";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const registerUser = () => {
    alert("Registered Successfully! (Demo only)");
    navigate("/");
  };

  return (
    <div className="reg-container">
      <div className="reg-box">
        <h2>Register</h2>

        <input type="text" placeholder="Full Name" />
        <input type="text" placeholder="Create User ID" />
        <input type="password" placeholder="Create Password" />

        <select>
          <option>User</option>
          <option>Admin</option>
        </select>

        <button onClick={registerUser}>Register</button>

        <p>
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}
