import Navbar from "../components/Navbar";
import DashboardCard from "../components/DashboardCard";
import Charts from "../components/Charts";
import RecentTable from "../components/RecentTable";
import { stats } from "../data/dummyData";

import {
  Grid,
  Container,
  Typography,
  Box,
} from "@mui/material";

export default function Dashboard() {
  return (
    <>
      <Navbar />

      <Container maxWidth="xl" sx={{ mt: 5, mb: 5 }}>
        <Typography
          variant="h4"
          fontWeight="bold"
          gutterBottom
        >
          AI Document Verification Dashboard
        </Typography>

        {/* Statistics Cards */}

        <Grid container spacing={3}>
          {stats.map((item) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={3}
              key={item.title}
            >
              <DashboardCard
                title={item.title}
                value={item.value}
                color={item.color}
              />
            </Grid>
          ))}
        </Grid>

        {/* Charts */}

        <Box sx={{ mt: 5 }}>
          <Charts />
        </Box>

        {/* Recent Verifications */}

        <Box sx={{ mt: 5 }}>
          <RecentTable />
        </Box>
      </Container>
    </>
  );
}