import { useCert } from "../context/CertContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

function Manage() {
  const { certs, setCerts } = useCert();

  const deleteCert = (index) => {
    const updated = certs.filter((_, i) => i !== index);
    setCerts(updated);
  };

  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>
        Manage Certification Records
      </h2>

      {certs.map((c, i) => (
        <div key={i} style={{
          background: "white",
          padding: "15px",
          marginBottom: "10px",
          borderRadius: "8px",
          display: "flex",
          justifyContent: "space-between"
        }}>
          <div>
            <strong>{c.name}</strong> — {c.issuer}
          </div>
          <button
            onClick={() => deleteCert(i)}
            style={{
              background: "#ef4444",
              color: "white",
              border: "none",
              padding: "6px 10px",
              borderRadius: "6px"
            }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Manage;