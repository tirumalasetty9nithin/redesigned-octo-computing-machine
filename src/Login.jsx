import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Illustration from "./assets/login.svg?react";
import "./Login.css";

function Login() {
  const [activeField, setActiveField] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const role = e.target.role.value;

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("role", role);

    navigate("/dashboard");
  };

  return (
    <div className="login-container">

      {/* LEFT SIDE */}
      <div className="left-section">
        <div className="floating-wrapper">
          <Illustration
            className={`login-illustration ${
              activeField === "username"
                ? "look-user"
                : activeField === "password"
                ? "look-away"
                : ""
            }`}
          />
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="right-section">
        <div className="login-box">
          <h2>Member Login</h2>
          <p>Enter your credentials to access your dashboard</p>

          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Username"
              onFocus={() => setActiveField("username")}
              onBlur={() => setActiveField("")}
              required
            />

            <input
              type="password"
              placeholder="Password"
              onFocus={() => setActiveField("password")}
              onBlur={() => setActiveField("")}
              required
            />

            <select name="role" required>
              <option value="">Login as...</option>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>

            <button type="submit">Login</button>
          </form>

        </div>
      </div>
    </div>
  );
}

export default Login;