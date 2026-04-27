import { useState } from "react";
import { useNavigate } from "react-router-dom";
import bg from "../assets/login-bg.png";
import logo from "../assets/logo.png";

export default function Login({ setUser }) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("User");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault(); // 🔥 IMPORTANT FIX (prevents reload)

    if (!name.trim()) {
      setError("Please enter your name");
      return;
    }

    const userData = { name, role };

    localStorage.setItem("user", JSON.stringify(userData));

    setUser(userData); // 🔥 CRITICAL

    if (role === "Admin") {
      navigate("/admin");
    } else {
      navigate("/home");
    }
  };

  return (
    <div className="login-container">

      {/* LEFT IMAGE */}
      <div
        className="login-left"
        style={{ backgroundImage: `url(${bg})` }}
      />

      {/* RIGHT LOGIN */}
      <div className="login-right">
        <form className="login-card" onSubmit={handleLogin}>

          <img src={logo} className="login-logo" alt="logo" />

          <h2>Welcome 👋</h2>
          <p>Login to continue</p>

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          {error && <p className="error-text">{error}</p>}

          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option>User</option>
            <option>Volunteer</option>
            <option>Admin</option>
          </select>

          <button type="submit">Login</button>

        </form>
      </div>
    </div>
  );
}