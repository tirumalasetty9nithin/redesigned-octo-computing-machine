import { useState } from "react";
import { useCert } from "../context/CertContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

function Home() {
  const { certs, setCerts } = useCert();
  const [name, setName] = useState("");
  const [issuer, setIssuer] = useState("");
  const [date, setDate] = useState("");

  const addCert = () => {
    if (!name || !issuer || !date) return;

    setCerts([...certs, { name, issuer, date }]);
    setName("");
    setIssuer("");
    setDate("");
  };

  const getStatus = (expiry) => {
    const today = new Date();
    const exp = new Date(expiry);
    const diff = (exp - today) / (1000 * 60 * 60 * 24);

    if (diff < 0) return "Expired";
    if (diff <= 30) return "Expiring Soon";
    return "Valid";
  };

  const valid = certs.filter(c => getStatus(c.date) === "Valid").length;
  const expired = certs.filter(c => getStatus(c.date) === "Expired").length;
  const expiring = certs.filter(c => getStatus(c.date) === "Expiring Soon").length;

  return (
    <div>
      <h1 style={{ fontSize: "28px", marginBottom: "30px" }}>
        Dashboard Overview
      </h1>

      {/* STAT CARDS */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
        <Card title="Total" value={certs.length} />
        <Card title="Valid" value={valid} />
        <Card title="Expired" value={expired} />
        <Card title="Expiring Soon" value={expiring} />
      </div>

      {/* ADD PANEL */}
      <div style={panelStyle}>
        <h3 style={{ marginBottom: "15px" }}>Add Certification</h3>
        <div style={{ display: "flex", gap: "10px" }}>
          <input
            placeholder="Certification Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={inputStyle}
          />
          <input
            placeholder="Issuer"
            value={issuer}
            onChange={(e) => setIssuer(e.target.value)}
            style={inputStyle}
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={inputStyle}
          />
          <button onClick={addCert} style={addBtn}>
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

const Card = ({ title, value }) => (
  <div style={{
    flex: 1,
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
  }}>
    <h4 style={{ color: "#64748b" }}>{title}</h4>
    <p style={{ fontSize: "22px", fontWeight: "600" }}>{value}</p>
  </div>
);

const panelStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
};

const inputStyle = {
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #ddd"
};

const addBtn = {
  background: "#2563eb",
  color: "white",
  padding: "8px 15px",
  border: "none",
  borderRadius: "6px"
};

export default Home;