import { Routes, Route, useLocation } from "react-router-dom";
import AdminDashboard from "./pages/AdminDashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Recommendations from "./pages/Recommendations";
import SubmitProperty from "./pages/SubmitProperty";
import User from "./pages/User";
import Navbar from "./components/Navbar";

export default function App() {
  const location = useLocation();

  return (
    <>
      {/* Navbar hidden on Login and Register */}
      {location.pathname !== "/" && location.pathname !== "/register" && (
        <Navbar />
      )}

      <Routes>
        {/* Login (first page) */}
        <Route path="/" element={<Login />} />
<Route path="/admin" element={<AdminDashboard />} />

        {/* Register */}
        <Route path="/register" element={<Register />} />

        {/* Dashboard pages */}
        <Route path="/home" element={<Home />} />
        <Route path="/recommendations" element={<Recommendations />} />
        <Route path="/submit-property" element={<SubmitProperty />} />
        <Route path="/user" element={<User />} />
      </Routes>
    </>
  );
}
