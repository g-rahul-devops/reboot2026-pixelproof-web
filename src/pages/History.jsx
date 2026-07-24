import { useMemo, useState } from "react";
import Navbar from "../components/Navbar";

import {
  Box,
  Button,
  Chip,
  Container,
  Grid,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

const historyData = [
  {
    id: "PP-1001",
    candidate: "Rahul Gujarathi",
    document: "Aadhaar Card",
    status: "Verified",
    risk: "Low",
    date: "24 Jul 2026",
  },
  {
    id: "PP-1002",
    candidate: "Anji Reddy",
    document: "PAN Card",
    status: "Under Review",
    risk: "Medium",
    date: "23 Jul 2026",
  },
  {
    id: "PP-1003",
    candidate: "Bhargavi Ganji",
    document: "Passport",
    status: "Tampered",
    risk: "High",
    date: "22 Jul 2026",
  },
  {
    id: "PP-1004",
    candidate: "Sai Kumar",
    document: "Driving Licence",
    status: "Verified",
    risk: "Low",
    date: "21 Jul 2026",
  },
  {
    id: "PP-1005",
    candidate: "Kiran Rao",
    document: "Degree Certificate",
    status: "Verified",
    risk: "Low",
    date: "20 Jul 2026",
  },
];

export default function History() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [risk, setRisk] = useState("All");

  const filteredData = useMemo(() => {
    return historyData.filter((item) => {
      const matchesSearch =
        item.candidate.toLowerCase().includes(search.toLowerCase()) ||
        item.document.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        status === "All" || item.status === status;

      const matchesRisk =
        risk === "All" || item.risk === risk;

      return matchesSearch && matchesStatus && matchesRisk;
    });
  }, [search, status, risk]);

  return (
    <>
      <Navbar />

      <Container maxWidth="xl" sx={{ mt: 5 }}>

        <Typography variant="h4" fontWeight="bold">
          Verification History
        </Typography>

        <Typography color="gray" mb={4}>
          View all previously verified documents
        </Typography>

        <Paper
          sx={{
            p: 3,
            mb: 3,
            borderRadius: 4,
          }}
        >
          <Grid container spacing={2}>

            <Grid size={{ xs: 12, md: 5 }}>
              <TextField
                fullWidth
                label="Search Candidate / Document"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
              <TextField
                select
                fullWidth
                label="Status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <MenuItem value="All">All</MenuItem>
                <MenuItem value="Verified">Verified</MenuItem>
                <MenuItem value="Under Review">Under Review</MenuItem>
                <MenuItem value="Tampered">Tampered</MenuItem>
              </TextField>
            </Grid>

            <Grid size={{ xs: 12, md: 2 }}>
              <TextField
                select
                fullWidth
                label="Risk"
                value={risk}
                onChange={(e) => setRisk(e.target.value)}
              >
                <MenuItem value="All">All</MenuItem>
                <MenuItem value="Low">Low</MenuItem>
                <MenuItem value="Medium">Medium</MenuItem>
                <MenuItem value="High">High</MenuItem>
              </TextField>
            </Grid>

            <Grid size={{ xs: 12, md: 2 }} display="flex" alignItems="center">
              <Button
                fullWidth
                variant="contained"
              >
                Export CSV
              </Button>
            </Grid>

          </Grid>
        </Paper>

        <TableContainer
          component={Paper}
          sx={{
            borderRadius: 4,
          }}
        >
          <Table>

            <TableHead
              sx={{
                bgcolor: "#f8fafc",
              }}
            >
              <TableRow>

                <TableCell>
                  <b>Verification ID</b>
                </TableCell>

                <TableCell>
                  <b>Candidate</b>
                </TableCell>

                <TableCell>
                  <b>Document</b>
                </TableCell>

                <TableCell>
                  <b>Status</b>
                </TableCell>

                <TableCell>
                  <b>Risk</b>
                </TableCell>

                <TableCell>
                  <b>Date</b>
                </TableCell>

                <TableCell align="center">
                  <b>Action</b>
                </TableCell>

              </TableRow>
            </TableHead>

            <TableBody>

              {filteredData.map((row) => (

                <TableRow
                  key={row.id}
                  hover
                >

                  <TableCell>{row.id}</TableCell>

                  <TableCell>{row.candidate}</TableCell>

                  <TableCell>{row.document}</TableCell>

                  <TableCell>

                    <Chip
                      label={row.status}
                      color={
                        row.status === "Verified"
                          ? "success"
                          : row.status === "Tampered"
                          ? "error"
                          : "warning"
                      }
                    />

                  </TableCell>

                  <TableCell>

                    <Chip
                      label={row.risk}
                      color={
                        row.risk === "Low"
                          ? "success"
                          : row.risk === "High"
                          ? "error"
                          : "warning"
                      }
                    />

                  </TableCell>

                  <TableCell>{row.date}</TableCell>

                  <TableCell align="center">

                    <Button
                      variant="outlined"
                      size="small"
                    >
                      View
                    </Button>

                  </TableCell>

                </TableRow>

              ))}

              {filteredData.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    align="center"
                  >
                    No records found.
                  </TableCell>
                </TableRow>
              )}

            </TableBody>

          </Table>
        </TableContainer>

      </Container>
    </>
  );
}