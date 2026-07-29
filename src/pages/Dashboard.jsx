import Navbar from "../components/Navbar";
import DashboardCard from "../components/DashboardCard";
import Charts from "../components/Charts";
import { useNavigate } from "react-router-dom";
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
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const allVerifications = getVerifications();

  const dashboardStats = [
    {
      title: role === "Admin" ? "Total Documents" : "My Documents",
      value: allVerifications.length,
      color: "#2563eb",
    },
    {
      title: "Verified",
      value: allVerifications.filter((v) => v.status === "Verified").length,
      color: "#16a34a",
    },
    {
      title: "Accepted",
      value: allVerifications.filter((v) => v.status === "Review").length,
      color: "#f59e0b",
    },
    {
      title: "Rejected",
      value: allVerifications.filter((v) => v.status === "Rejected").length,
      color: "#dc2626",
    },
  ];

  const recentActivity = [
    {
      title: "Pending Approval",
      value: allVerifications.filter((v) => v.status === "Pending").length,
      color: "warning",
    },
    {
      title: "Approved",
      value: allVerifications.filter((v) => v.status === "Verified").length,
      color: "success",
    },
    {
      title: "Manual Review",
      value: allVerifications.filter((v) => v.status === "Review").length,
      color: "info",
    },
    {
      title: "Rejected",
      value: allVerifications.filter((v) => v.status === "Rejected").length,
      color: "error",
    },
  ];

  return (
    <>
      <Navbar />

      <Container
        maxWidth={false}
        disableGutters
        sx={{
          mt: 3,
          px: { xs: 2, md: 5 },
          pb: 4,
          width: "100%",
        }}
      >

        <Typography variant="h4" fontWeight="bold" sx={{ mb: 5 }}>
          AI Document Verification Dashboard
        </Typography>

        <Grid container spacing={2} mb={2}>

          {dashboardStats.map((item) => (
            <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={item.title}>
              <Box
                sx={{
                  cursor: "pointer",
                }}
                onClick={() =>
                  navigate("/history", {
                    state: {
                      filter: item.title,
                    },
                  })
                }
              >
                <DashboardCard
                  title={item.title}
                  value={item.value}
                  color={item.color}
                />
              </Box>
            </Grid>
          ))}

        </Grid>

        <Grid container spacing={4} sx={{ mt: 2, mb: 4 }}>
          <Grid size={12}>
            <Paper
              sx={{
                p: 4,
                borderRadius: 4,
                minHeight: 520,
              }}
            >
              <Charts verifications={allVerifications} />
            </Paper>
          </Grid>
        </Grid>

        <Grid
          container
          spacing={4}
          sx={{
            mt: 1,
            alignItems: "stretch",
          }}
        >
          {role !== "User" && (
            <Grid size={{ xs: 12, lg: 6 }}>
              <Paper
                sx={{
                  p: 3,
                  borderRadius: 4,
                  minHeight: 350,
                  height: "100%",
                }}
              >

                <Typography variant="h6" sx={{ mb: 1 }}>
                  Recent Activity
                </Typography>

                <Divider sx={{ my: 1 }} />

                {recentActivity.map((item) => (
                  <Box
                    key={item.title}
                    sx={{
                      mb: 2,
                      p: 2,
                      borderRadius: 2,
                      bgcolor: "#f8fafc",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography variant="body2" fontWeight="bold">
                      {item.title}
                    </Typography>

                    <Chip
                      label={item.value}
                      color={item.color}
                      size="small"
                    />
                  </Box>
                ))}

              </Paper>
            </Grid>
          )}

        </Grid>

      </Container>
    </>
  );
}