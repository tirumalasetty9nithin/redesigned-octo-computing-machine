import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function PreAuth() {
  const navigate = useNavigate();

  return (
    <div style={{ height: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#111827", color: "white" }}>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 style={{ fontSize: "48px", marginBottom: "20px" }}>CertTracker</h1>
        <button onClick={() => navigate("/login")} style={{ marginRight: "15px", padding: "10px 20px" }}>
          Login
        </button>
        <button onClick={() => navigate("/register")} style={{ padding: "10px 20px" }}>
          Create Account
        </button>
      </motion.div>
    </div>
  );
}

export default PreAuth;