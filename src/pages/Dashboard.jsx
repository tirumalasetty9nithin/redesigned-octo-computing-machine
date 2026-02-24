import { useState, useEffect } from "react";
import "./Dashboard.css";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

function Dashboard() {

  const role = localStorage.getItem("role");

  // Load certifications from localStorage
  const [certifications, setCertifications] = useState(() => {
    const saved = localStorage.getItem("certifications");
    return saved ? JSON.parse(saved) : [];
  });

  const [newCert, setNewCert] = useState({
    name: "",
    issuer: "",
    expiry: ""
  });

  // Save to localStorage whenever certifications change
  useEffect(() => {
    localStorage.setItem("certifications", JSON.stringify(certifications));
  }, [certifications]);

  const handleChange = (e) => {
    setNewCert({
      ...newCert,
      [e.target.name]: e.target.value
    });
  };

  const addCertification = () => {
    if (!newCert.name || !newCert.issuer || !newCert.expiry) return;

    setCertifications([
      ...certifications,
      { id: Date.now(), ...newCert }
    ]);

    setNewCert({
      name: "",
      issuer: "",
      expiry: ""
    });
  };

  const deleteCertification = (id) => {
    setCertifications(certifications.filter(cert => cert.id !== id));
  };

  const isExpired = (date) => {
    return new Date(date) < new Date();
  };

  const isExpiringSoon = (date) => {
    const today = new Date();
    const expiryDate = new Date(date);
    const diffDays = (expiryDate - today) / (1000 * 60 * 60 * 24);
    return diffDays > 0 && diffDays <= 30;
  };

  // Stats
  const totalCerts = certifications.length;
  const expiredCerts = certifications.filter(cert => isExpired(cert.expiry)).length;
  const validCerts = certifications.filter(cert => !isExpired(cert.expiry)).length;
  const expiringSoonCerts = certifications.filter(cert => isExpiringSoon(cert.expiry)).length;

  // Chart Data
  const chartData = [
    { name: "Valid", value: validCerts },
    { name: "Expired", value: expiredCerts },
    { name: "Expiring Soon", value: expiringSoonCerts }
  ];

  const COLORS = ["#28a745", "#dc3545", "#ffa500"];

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    window.location.href = "/";
  };

  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <div className="sidebar">
        <h2>CertTracker</h2>
        <ul>
          <li>Dashboard</li>
          {role === "admin" && <li>Admin Panel</li>}
          <li>My Certifications</li>
          <li onClick={handleLogout}>Logout</li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <h1>Certification Dashboard</h1>

        {role === "admin" && (
          <div style={{ marginBottom: "20px", color: "red" }}>
            Admin Access Enabled
          </div>
        )}

        {/* Stats Cards */}
        <div className="stats-cards">
          <div className="stat-card">
            <h3>Total</h3>
            <p>{totalCerts}</p>
          </div>

          <div className="stat-card valid">
            <h3>Valid</h3>
            <p>{validCerts}</p>
          </div>

          <div className="stat-card expired">
            <h3>Expired</h3>
            <p>{expiredCerts}</p>
          </div>

          <div className="stat-card soon">
            <h3>Expiring Soon</h3>
            <p>{expiringSoonCerts}</p>
          </div>
        </div>

        {/* Chart */}
        <div className="chart-container">
          <h2>Certification Analytics</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label
              >
                {chartData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Add Form */}
        <div className="form-section">
          <input
            type="text"
            name="name"
            placeholder="Certification Name"
            value={newCert.name}
            onChange={handleChange}
          />

          <input
            type="text"
            name="issuer"
            placeholder="Issuer"
            value={newCert.issuer}
            onChange={handleChange}
          />

          <input
            type="date"
            name="expiry"
            value={newCert.expiry}
            onChange={handleChange}
          />

          <button onClick={addCertification}>Add</button>
        </div>

        {/* Table */}
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Issuer</th>
              <th>Expiry</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {certifications.map(cert => (
              <tr key={cert.id} className={isExpired(cert.expiry) ? "expired" : ""}>
                <td>{cert.name}</td>
                <td>{cert.issuer}</td>
                <td>{cert.expiry}</td>
                <td>
                  {isExpired(cert.expiry)
                    ? <span className="expired-text">Expired</span>
                    : isExpiringSoon(cert.expiry)
                    ? <span className="soon-text">Expiring Soon</span>
                    : <span className="valid-text">Valid</span>}
                </td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deleteCertification(cert.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default Dashboard;