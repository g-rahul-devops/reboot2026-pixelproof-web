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

      </Container>
    </>
  );
}