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
} from "recharts";

const pieData = [
  { name: "Verified", value: 78 },
  { name: "Review", value: 15 },
  { name: "Tampered", value: 7 },
];

const COLORS = ["#16a34a", "#f59e0b", "#dc2626"];

const barData = [
  { day: "Mon", docs: 30 },
  { day: "Tue", docs: 45 },
  { day: "Wed", docs: 38 },
  { day: "Thu", docs: 55 },
  { day: "Fri", docs: 67 },
];

export default function Charts() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "2fr 1fr",
        gap: "25px",
        marginTop: "40px",
      }}
    >
      <div
        style={{
          background: "white",
          padding: 20,
          borderRadius: 15,
          boxShadow: "0 5px 15px rgba(0,0,0,.08)",
        }}
      >
        <h3>Daily Verification</h3>

        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={barData}>
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="docs" fill="#16a34a" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div
        style={{
          background: "white",
          padding: 20,
          borderRadius: 15,
          boxShadow: "0 5px 15px rgba(0,0,0,.08)",
        }}
      >
        <h3>Risk Distribution</h3>

        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              outerRadius={90}
              label
            >
              {pieData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}