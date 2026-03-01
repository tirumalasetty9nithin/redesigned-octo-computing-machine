import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { motion } from "framer-motion";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [role, setRole] = useState("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
  const storedUsers =
    JSON.parse(localStorage.getItem("users")) || [];

  console.log("Stored Users:", storedUsers);

  const matchedUser = storedUsers.find(
    (u) =>
      u.email === email &&
      u.password === password &&
      u.role === role
  );

  console.log("Matched User:", matchedUser);

  if (!matchedUser) {
    alert("Invalid credentials");
    return;
  }

  login(matchedUser);

  console.log("After login localStorage:", localStorage.getItem("currentUser"));

  navigate("/dashboard");
};

  return (
    <div style={container}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={card}
      >
        <h2 style={{ marginBottom: "20px" }}>CertTracker Login</h2>

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={input}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={input}
        />

        <button onClick={handleLogin} style={button}>
          Login
        </button>
      </motion.div>
    </div>
  );
}

const container = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg, #1e293b, #0f172a)"
};

const card = {
  background: "white",
  padding: "40px",
  borderRadius: "12px",
  width: "350px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  display: "flex",
  flexDirection: "column",
  gap: "15px"
};

const input = {
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc"
};

const button = {
  background: "#2563eb",
  color: "white",
  padding: "10px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

export default Login;