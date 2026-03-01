import { PieChart, Pie, Cell, Legend } from "recharts";
import { useCert } from "../context/CertContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

function Analytics() {
  const { certs } = useCert();

  const getStatus = (expiry) => {
    const today = new Date();
    const exp = new Date(expiry);
    const diff = (exp - today) / (1000 * 60 * 60 * 24);

    if (diff < 0) return "Expired";
    if (diff <= 30) return "Expiring Soon";
    return "Valid";
  };

  const data = [
    { name: "Expired", value: certs.filter(c => getStatus(c.date) === "Expired").length },
    { name: "Expiring Soon", value: certs.filter(c => getStatus(c.date) === "Expiring Soon").length },
    { name: "Valid", value: certs.filter(c => getStatus(c.date) === "Valid").length }
  ];

  const COLORS = ["#ef4444", "#f59e0b", "#22c55e"];

  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>Analytics</h2>
      <PieChart width={400} height={300}>
        <Pie data={data} dataKey="value" outerRadius={100}>
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i]} />
          ))}
        </Pie>
        <Legend />
      </PieChart>
    </div>
  );
}

export default Analytics;