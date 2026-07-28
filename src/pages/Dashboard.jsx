import Navbar from "../components/Navbar";
import DashboardCard from "../components/DashboardCard";
import Charts from "../components/Charts";
import RecentTable from "../components/RecentTable";

import { getStats } from "../data/dummyData";
import { getVerifications } from "../data/verificationStore";

import {
  Grid,
  Container,
  Typography,
  Paper,
  Box,
  Chip,
  Divider,
} from "@mui/material";

export default function Dashboard() {
  const role = localStorage.getItem("role");
  const dashboardStats =
  role === "Admin"
    ? getStats().map((item, index) =>
        index === 0
          ? {
              ...item,
              value: getVerifications().length,
            }
          : item
      )
    : [
        {
          title: "My Documents",
          value: getVerifications().length,
          color: "#2563eb",
        },
        {
          title: "Verified",
          value: getVerifications().filter(
            (item) => item.status === "Verified"
          ).length,
          color: "#16a34a",
        },
        {
          title: "Processing",
          value: 1,
          color: "#f59e0b",
        },
        {
          title: "Action Required",
          value: getVerifications().filter(
            (item) =>
              item.status === "Review" ||
              item.status === "Rejected"
          ).length,
          color: "#dc2626",
        },
      ];
const recentActivity = getVerifications().slice(0, 5);

  return (
    <>
      <Navbar />

      <Container maxWidth="xl" sx={{ mt: 5, mb: 5 }}>

        <Typography variant="h4" fontWeight="bold">
          AI Document Verification Dashboard
        </Typography>

        <Typography color="gray" mb={4}>
          Monitor document verification, AI confidence and blockchain audit
        </Typography>

        <Grid container spacing={3}>

          {dashboardStats.map((item) => (
            <Grid item xs={12} md={3} key={item.title}>
              <DashboardCard
                title={item.title}
                value={item.value}
                color={item.color}
              />
            </Grid>
          ))}

        </Grid>

        <Grid container spacing={3} sx={{ mt: 2 }}>

          <Grid item xs={12} md={8}>
            <Paper
              sx={{
                p: 3,
                borderRadius: 4,
              }}
            >
              <Typography variant="h6" gutterBottom>
                Verification Analytics
              </Typography>

              <Charts />
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>

            <Paper
              sx={{
                p: 3,
                borderRadius: 4,
                mb: 3,
              }}
            >

              <Typography variant="h6">
                AI Engine Status
              </Typography>

              <Divider sx={{ my: 2 }} />

              <Box display="flex" justifyContent="space-between" mb={2}>
                <Typography>OCR Engine</Typography>
                <Chip label="Running" color="success" />
              </Box>

              <Box display="flex" justifyContent="space-between" mb={2}>
                <Typography>Metadata Engine</Typography>
                <Chip label="Healthy" color="success" />
              </Box>

              <Box display="flex" justifyContent="space-between" mb={2}>
                <Typography>Tamper Detection</Typography>
                <Chip label="Running" color="success" />
              </Box>

              <Box display="flex" justifyContent="space-between">
                <Typography>Blockchain</Typography>
                <Chip label="Connected" color="primary" />
              </Box>

            </Paper>

            <Paper
              sx={{
                p: 3,
                borderRadius: 4,
              }}
            >

              <Typography variant="h6">
                Recent Activity
              </Typography>

              <Divider sx={{ my: 2 }} />
              
              {recentActivity.length === 0 ? (
  <Typography color="text.secondary">
    No recent activity available.
  </Typography>
) : (
  recentActivity.map((item) => (
    <Box
      key={item.id}
      sx={{
        mb: 2,
        p: 2,
        borderRadius: 2,
        bgcolor: "#f8fafc",
      }}
    >
      <Typography fontWeight="bold">
        {item.candidate}
      </Typography>

      <Typography variant="body2" color="text.secondary">
        {item.document}
      </Typography>

      <Chip
        sx={{ mt: 1 }}
        label={item.status}
        color={
          item.status === "Verified"
            ? "success"
            : item.status === "Review"
            ? "warning"
            : "error"
        }
      />
    </Box>
  ))
)}
              
            </Paper>

          </Grid>

        </Grid>

        <Box sx={{ mt: 4 }}>
          <RecentTable />
        </Box>

      </Container>
    </>
  );
}