import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Legend,
} from "recharts";

const STATUS_COLORS = {
  Verified: "#16a34a",
  Review: "#f59e0b",
  Rejected: "#dc2626",
  Pending: "#2563eb",
};

const DEFAULT_PIE = [
  { name: "Verified", value: 78 },
  { name: "Review", value: 15 },
  { name: "Rejected", value: 7 },
];

const DEFAULT_BAR = [
  { day: "Mon", docs: 30 },
  { day: "Tue", docs: 45 },
  { day: "Wed", docs: 38 },
  { day: "Thu", docs: 55 },
  { day: "Fri", docs: 67 },
];

export default function Charts({ verifications = [] }) {
  // barData: count docs uploaded per date (last 7 dates)
  const dateMap = {};
  verifications.forEach((v) => {
    const d = v.date || "Unknown";
    dateMap[d] = (dateMap[d] || 0) + 1;
  });
  const barData =
    Object.keys(dateMap).length > 0
      ? Object.entries(dateMap)
          .slice(-7)
          .map(([day, docs]) => ({ day, docs }))
      : DEFAULT_BAR;

  // pieData: count docs by status
  const statusMap = {};
  verifications.forEach((v) => {
    const s = v.status || "Unknown";
    statusMap[s] = (statusMap[s] || 0) + 1;
  });
  const pieData =
    Object.keys(statusMap).length > 0
      ? Object.entries(statusMap).map(([name, value]) => ({ name, value }))
      : DEFAULT_PIE;
  return (
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))",
      gap: "35px",
      width: "100%",
      marginTop: "20px",
      alignItems: "stretch",
    }}
  >
    <div
      style={{
        background: "white",
        padding: "30px",
        borderRadius: "18px",
        boxShadow: "0 5px 15px rgba(0,0,0,.08)",
        minHeight: "420px",
        minWidth: 0,
      }}
    >
      <h2 style={{ marginBottom: 20 }}>Daily Verification</h2>

      <ResponsiveContainer width="100%" height={340}>
        <BarChart
          data={barData}
          margin={{
            top: 10,
            right: 20,
            left: 10,
            bottom: 20,
          }}
        >
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Bar
            dataKey="docs"
            fill="#16a34a"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>

    <div
      style={{
        background: "white",
        padding: "30px",
        borderRadius: "18px",
        boxShadow: "0 5px 15px rgba(0,0,0,.08)",
        minHeight: "420px",
        minWidth: 0,
      }}
    >
      <h2 style={{ marginBottom: 20 }}>Risk Distribution</h2>

      <ResponsiveContainer width="100%" height={340}>
        <PieChart>
          <Pie
            data={pieData}
            dataKey="value"
            cx="50%"
            cy="45%"
            outerRadius="34%"
            innerRadius="14%"
            label={({ name }) => name}
            labelLine={false}
          >
            {pieData.map((entry, index) => (
              <Cell
                key={index}
                fill={STATUS_COLORS[entry.name] || "#94a3b8"}
              />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  </div>
);
}