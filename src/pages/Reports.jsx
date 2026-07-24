import Navbar from "../components/Navbar";

import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  Grid,
  Paper,
  Typography,
} from "@mui/material";

import {
  Download,
  Printer,
  Share2,
  FileCheck,
} from "lucide-react";

export default function Reports() {
  return (
    <>
      <Navbar />

      <Container maxWidth="lg" sx={{ mt: 5, mb: 5 }}>

        <Typography
          variant="h4"
          fontWeight="bold"
        >
          Verification Report
        </Typography>

        <Typography
          color="gray"
          mb={4}
        >
          AI Powered Document Verification Summary
        </Typography>

        <Paper
          sx={{
            p: 4,
            borderRadius: 4,
          }}
        >
          <Grid container spacing={4}>

            {/* Left Side */}

            <Grid size={{ xs: 12, md: 6 }}>

              <Card sx={{ borderRadius: 4 }}>
                <CardContent>

                  <Typography variant="h6">
                    Candidate Details
                  </Typography>

                  <Divider sx={{ my: 2 }} />

                  <Typography>
                    <b>Name :</b> Rahul Gujarathi
                  </Typography>

                  <Typography>
                    <b>Document :</b> Aadhaar Card
                  </Typography>

                  <Typography>
                    <b>Verification ID :</b> PP-240726-001
                  </Typography>

                  <Typography>
                    <b>Date :</b> 24 Jul 2026
                  </Typography>

                  <Typography>
                    <b>Verification Time :</b> 12 Seconds
                  </Typography>

                </CardContent>
              </Card>

            </Grid>

            {/* Right Side */}

            <Grid size={{ xs: 12, md: 6 }}>

              <Card sx={{ borderRadius: 4 }}>
                <CardContent>

                  <Typography variant="h6">
                    AI Decision
                  </Typography>

                  <Divider sx={{ my: 2 }} />

                  <Typography>
                    AI Confidence
                  </Typography>

                  <Chip
                    label="98.4%"
                    color="success"
                    sx={{ mt: 1 }}
                  />

                  <Box mt={3}>

                    <Typography>
                      Risk Score
                    </Typography>

                    <Chip
                      label="12%"
                      color="success"
                    />

                  </Box>

                  <Box mt={3}>

                    <Typography>
                      Final Status
                    </Typography>

                    <Chip
                      label="VERIFIED"
                      color="success"
                    />

                  </Box>

                </CardContent>
              </Card>

            </Grid>

          </Grid>

          <Paper
            sx={{
              mt: 4,
              p: 3,
              borderRadius: 3,
              bgcolor: "#f8fafc",
            }}
          >

            <Typography
              variant="h6"
              gutterBottom
            >
              Verification Summary
            </Typography>

            <Typography>
              ✔ OCR Extraction Successful
            </Typography>

            <Typography>
              ✔ Metadata Verified
            </Typography>

            <Typography>
              ✔ QR Code Validated
            </Typography>

            <Typography>
              ✔ No Forgery Detected
            </Typography>

            <Typography>
              ✔ Blockchain Hash Stored
            </Typography>

            <Typography>
              ✔ AI Classified as Genuine
            </Typography>

          </Paper>

          <Box
            sx={{
              mt: 4,
              display: "flex",
              gap: 2,
            }}
          >

            <Button
              variant="contained"
              startIcon={<Download size={18} />}
            >
              Download PDF
            </Button>

            <Button
              variant="outlined"
              startIcon={<Printer size={18} />}
            >
              Print
            </Button>

            <Button
              variant="outlined"
              startIcon={<Share2 size={18} />}
            >
              Share
            </Button>

          </Box>

        </Paper>

      </Container>
    </>
  );
}