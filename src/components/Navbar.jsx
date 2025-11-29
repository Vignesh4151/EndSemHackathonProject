import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="logo">Property Value Enhancer</h1>

        <div className="nav-links">
          <Link to="/home">Home</Link>
          <Link to="/recommendations">Recommendations</Link>
          <Link to="/submit-property">Submit Property</Link>
          <Link to="/user">User</Link>
        </div>
      </div>
    </nav>
  );
}
