import Navbar from "../components/Navbar";
import { useLocation } from "react-router-dom";
import {
  getLatestVerification,
  updateVerificationStatus,
} from "../data/verificationStore";
import jsPDF from "jspdf";

import {
  Box,
  Button,
  Container,
  Divider,
  Grid,
  LinearProgress,
  Paper,
  Typography,
} from "@mui/material";
import { FileText } from "lucide-react";

export default function Result() {

  const location = useLocation();

  const data =
    location.state?.verification || getLatestVerification();

  if (!data) {
    return (
      <>
        <Navbar />
        <Container sx={{ mt: 5 }}>
          <Typography>Loading verification...</Typography>
        </Container>
      </>
    );
  }

  const aiChecks = [
    {
      title: "OCR Extraction",
      value: 98,
      color: "success",
    },
    {
      title: "Metadata Validation",
      value: 100,
      color: "primary",
    },
    {
      title: "Forgery Detection",
      value: 96,
      color: "warning",
    },
    {
      title: "QR Validation",
      value: 100,
      color: "success",
    },
    {
      title: "Digital Signature",
      value: 95,
      color: "secondary",
    },
  ];

  const role = localStorage.getItem("role");

  const handleDecision = (status) => {
    updateVerificationStatus(data.id, status);
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.text("PixelProof Verification Report", 20, 20);
    doc.setFontSize(14);
    doc.text(`Candidate: ${data.candidate || "-"}`, 20, 40);
    doc.text(`Document: ${data.document || "-"}`, 20, 50);
    doc.text(`Status: ${data.status || "-"}`, 20, 60);
    doc.text(`AI Confidence: ${data.confidence || "-"}`, 20, 70);
    doc.save(`Verification-${data.candidate || "document"}.pdf`);
  };

  const shareReport = async () => {
    if (!navigator.share) {
      alert("Sharing is not supported in this browser.");
      return;
    }

    await navigator.share({
      title: data.document || "PixelProof Verification Report",
      text: `Verification result: ${data.status || "Pending"}`,
    });
  };

  return (
    <>
      <Navbar />

      <Container
        maxWidth="xl"
        sx={{
          mt: 5,
          mb: 5,
        }}
      >

        <Typography
          variant="h4"
          fontWeight="bold"
        >
          AI Verification Report
        </Typography>

        <Typography
          color="gray"
          mb={4}
        >
          Enterprise Document Intelligence Report
        </Typography>

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper
              sx={{
                p: 4,
                borderRadius: 4,
                height: "100%",
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Typography variant="h5" fontWeight="bold">
                Uploaded Document
              </Typography>

              <Divider sx={{ my: 3 }} />

              <FileText
                size={64}
                color="#2563eb"
                style={{ alignSelf: "center" }}
              />

              <Typography mt={2} fontWeight="bold">
                {data.document}
              </Typography>

              <Typography mt={1} color="text.secondary">
                Uploaded by {data.candidate}
              </Typography>

              <Box
                sx={{
                  mt: 4,
                  display: "flex",
                  justifyContent: "center",
                  gap: 2,
                  flexWrap: "wrap",
                }}
              >
                <Button variant="outlined" onClick={downloadPDF}>
                  Download
                </Button>

                <Button variant="outlined" onClick={shareReport}>
                  Share
                </Button>
              </Box>

              {(role === "Admin" || role === "HR") && (
                <Box
                  sx={{
                    mt: "auto",
                    pt: 5,
                    mb: 6,
                    display: "flex",
                    justifyContent: "center",
                    gap: 2,
                    flexWrap: "wrap",
                  }}
                >
                  <Button
                    variant="contained"
                    color="success"
                    onClick={() => handleDecision("Verified")}
                  >
                    Accept
                  </Button>

                  <Button
                    variant="contained"
                    color="warning"
                    onClick={() => handleDecision("Review")}
                  >
                    Manual Review
                  </Button>

                  <Button
                    variant="contained"
                    color="error"
                    onClick={() => handleDecision("Rejected")}
                  >
                    Reject
                  </Button>
                </Box>
              )}
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Paper
              sx={{
                p: 4,
                borderRadius: 4,
                height: "100%",
              }}
            >

              <Typography
                variant="h5"
                fontWeight="bold"
              >
                AI Confidence Breakdown
              </Typography>

              <Divider sx={{ my: 3 }} />

              {aiChecks.map((item) => (

                <Box
                  key={item.title}
                  mb={3}
                >

                  <Box
                    display="flex"
                    justifyContent="space-between"
                  >

                    <Typography fontWeight="bold">
                      {item.title}
                    </Typography>

                    <Typography>
                      {item.value}%
                    </Typography>

                  </Box>

                  <LinearProgress
                    variant="determinate"
                    value={item.value}
                    color={item.color}
                    sx={{
                      mt: 1,
                      height: 10,
                      borderRadius: 5,
                    }}
                  />

                </Box>

              ))}
            </Paper>
          </Grid>

        </Grid>

      </Container>

    </>
  );

}