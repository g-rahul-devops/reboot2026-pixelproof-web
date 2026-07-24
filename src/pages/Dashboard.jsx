import Navbar from "../components/Navbar";
import DashboardCard from "../components/DashboardCard";
import Charts from "../components/Charts";
import RecentTable from "../components/RecentTable";
import { stats } from "../data/dummyData";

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

          {stats.map((item) => (
            <Grid size={{ xs: 12, md: 3 }} key={item.title}>
              <DashboardCard
                title={item.title}
                value={item.value}
                color={item.color}
              />
            </Grid>
          ))}

        </Grid>

        <Grid container spacing={3} sx={{ mt: 2 }}>

          <Grid size={{ xs: 12, md: 8 }}>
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

          <Grid size={{ xs: 12, md: 4 }}>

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

              <Typography mb={2}>
                ✅ Aadhaar verification completed
              </Typography>

              <Typography mb={2}>
                ✅ Blockchain hash stored
              </Typography>

              <Typography mb={2}>
                ⚠ Passport flagged for manual review
              </Typography>

              <Typography>
                📄 PAN card verified successfully
              </Typography>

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