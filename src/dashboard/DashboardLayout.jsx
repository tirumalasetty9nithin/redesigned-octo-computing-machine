import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useCert } from "../context/CertContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { motion } from "framer-motion";

function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      
      {/* SIDEBAR */}
      <div
        style={{
          width: "250px",
          background: "#0f172a",
          color: "white",
          padding: "30px 20px"
        }}
      >
        <h2 style={{ marginBottom: "40px" }}>CertTracker</h2>

        <nav style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          
          <NavLink to="/dashboard" end style={navStyle}>Home</NavLink>
          <NavLink to="/dashboard/certifications" style={navStyle}>Certifications</NavLink>
          <NavLink to="/dashboard/analytics" style={navStyle}>Analytics</NavLink>

          {user?.role === "admin" && (
            <NavLink to="/dashboard/manage" style={navStyle}>
              Manage Records
            </NavLink>
          )}

          <button onClick={handleLogout} style={logoutBtn}>
            Logout
          </button>
        </nav>
      </div>

      {/* MAIN CONTENT */}
      <div style={{ flex: 1, background: "#f1f5f9", padding: "40px" }}>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Outlet />
        </motion.div>
      </div>
    </div>
  );
}

const navStyle = ({ isActive }) => ({
  textDecoration: "none",
  color: isActive ? "#38bdf8" : "#cbd5e1",
  fontWeight: isActive ? "600" : "400",
});

const logoutBtn = {
  marginTop: "30px",
  background: "#ef4444",
  color: "white",
  padding: "8px",
  border: "none",
  borderRadius: "6px"
};

export default DashboardLayout;