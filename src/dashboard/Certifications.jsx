import { useCert } from "../context/CertContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

function Certifications() {
  const { certs } = useCert();

  const getStatus = (expiry) => {
    const today = new Date();
    const exp = new Date(expiry);
    const diff = (exp - today) / (1000 * 60 * 60 * 24);

    if (diff < 0) return "Expired";
    if (diff <= 30) return "Expiring Soon";
    return "Valid";
  };

  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>Saved Certifications</h2>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Issuer</th>
            <th>Expiry</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {certs.map((c, i) => (
            <tr key={i}>
              <td>{c.name}</td>
              <td>{c.issuer}</td>
              <td>{c.date}</td>
              <td>{getStatus(c.date)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const tableStyle = {
  width: "100%",
  background: "white",
  borderCollapse: "collapse",
  boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
};

export default Certifications;