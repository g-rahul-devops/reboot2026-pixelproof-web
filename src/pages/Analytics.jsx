import Navbar from "../components/Navbar";
import { getVerifications } from "../data/verificationStore";

import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
} from "@mui/material";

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
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";

const COLORS = ["#16a34a", "#f59e0b", "#ef4444"];

const barData = [
  { day: "Mon", docs: 42 },
  { day: "Tue", docs: 58 },
  { day: "Wed", docs: 36 },
  { day: "Thu", docs: 71 },
  { day: "Fri", docs: 64 },
];

const lineData = [
  { month: "Jan", accuracy: 92 },
  { month: "Feb", accuracy: 95 },
  { month: "Mar", accuracy: 96 },
  { month: "Apr", accuracy: 97 },
  { month: "May", accuracy: 98 },
];

const records = getVerifications();

const verified = records.filter(
  (r) => r.status === "Verified"
).length;

const review = records.filter(
  (r) => r.status === "Review"
).length;

const tampered = records.filter(
  (r) => r.status === "Rejected"
).length;

const pieData = [
  { name: "Verified", value: verified },
  { name: "Review", value: review },
  { name: "Tampered", value: tampered },
];

export default function Analytics() {
  return (
    <>
      <Navbar />

      <Container
        maxWidth={false}
        disableGutters
        sx={{ mt: 5, px: { xs: 2, md: 5 }, pb: 5, width: "100%" }}
      >

        <Typography variant="h4" fontWeight="bold">
          Analytics Dashboard
        </Typography>

        <Typography color="gray" mb={4}>
          AI Verification Insights
        </Typography>

        <Grid container spacing={3}>

          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ borderRadius: 4, height: "100%" }}>
              <CardContent>

                <Typography
                  variant="h6"
                  align="center"
                  gutterBottom
                >
                  Risk Distribution
                </Typography>

                <ResponsiveContainer
                  width="100%"
                  height={300}
                >
                  <PieChart>

                    <Pie
                      data={pieData}
                      dataKey="value"
                      outerRadius={100}
                    >
                      {pieData.map((entry, index) => (
                        <Cell
                          key={index}
                          fill={COLORS[index]}
                        />
                      ))}
                    </Pie>

                    <Tooltip />

                  </PieChart>
                </ResponsiveContainer>

              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ borderRadius: 4, height: "100%" }}>
              <CardContent>

                <Typography
                  variant="h6"
                  align="center"
                  gutterBottom
                >
                  Documents Verified
                </Typography>

                <ResponsiveContainer
                  width="100%"
                  height={300}
                >
                  <BarChart data={barData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="docs" fill="#16a34a" />
                  </BarChart>
                </ResponsiveContainer>

              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ borderRadius: 4, height: "100%" }}>
              <CardContent>

                <Typography
                  variant="h6"
                  align="center"
                  gutterBottom
                >
                  AI Accuracy Trend
                </Typography>

                <ResponsiveContainer
                  width="100%"
                  height={300}
                >
                  <LineChart data={lineData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="accuracy"
                      stroke="#2563eb"
                      strokeWidth={3}
                    />
                  </LineChart>
                </ResponsiveContainer>

              </CardContent>
            </Card>
          </Grid>

        </Grid>

      </Container>
    </>
  );
}