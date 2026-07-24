import Navbar from "../components/Navbar";
import { useLocation } from "react-router-dom";

import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Container,
  Divider,
  Grid,
  LinearProgress,
  Paper,
  Typography,
} from "@mui/material";

import {
  ScanText,
  Database,
  ShieldAlert,
  Blocks,
  FileText,
  ShieldCheck,
  BrainCircuit,
} from "lucide-react";

export default function Result() {

  const location = useLocation();

  const fileUrl = location.state?.fileUrl;
  const fileName = location.state?.fileName;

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

        <Grid container spacing={4}>

          {/* LEFT SIDE */}

          <Grid size={{ xs: 12, md: 4 }}>

            <Paper
              sx={{
                p: 3,
                borderRadius: 4,
                mb: 3,
              }}
            >

              <Typography
                variant="h6"
                gutterBottom
              >
                Uploaded Document
              </Typography>

              <Divider sx={{ mb: 3 }} />

              {fileUrl ? (

                <Box
                  sx={{
                    border: "1px solid #ddd",
                    borderRadius: 3,
                    overflow: "hidden",
                  }}
                >

                  <img
                    src={fileUrl}
                    alt="document"
                    style={{
                      width: "100%",
                      maxHeight: "420px",
                      objectFit: "contain",
                    }}
                  />

                </Box>

              ) : (

                <Paper
                  sx={{
                    p: 5,
                    textAlign: "center",
                    bgcolor: "#f8fafc",
                  }}
                >

                  <FileText
                    size={60}
                    color="#2563eb"
                  />

                  <Typography mt={2}>
                    No Preview Available
                  </Typography>

                </Paper>

              )}

              <Typography
                mt={3}
                fontWeight="bold"
              >
                {fileName || "Document.pdf"}
              </Typography>

            </Paper>

            <Paper
              sx={{
                p: 3,
                borderRadius: 4,
              }}
            >

              <Typography
                variant="h6"
              >
                Risk Score
              </Typography>

              <Divider sx={{ my: 3 }} />

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  position: "relative",
                }}
              >

                <CircularProgress
                  variant="determinate"
                  value={12}
                  size={180}
                  thickness={5}
                  color="success"
                />

                <Box
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    flexDirection: "column",
                  }}
                >

                  <Typography
                    variant="h3"
                    fontWeight="bold"
                  >
                    12%
                  </Typography>

                  <Chip
                    label="LOW RISK"
                    color="success"
                  />

                </Box>

              </Box>

              <Divider sx={{ my: 3 }} />

              <Typography>
                Candidate
              </Typography>

              <Typography
                fontWeight="bold"
              >
                Rahul Gujarathi
              </Typography>

              <Typography mt={2}>
                Document
              </Typography>

              <Typography
                fontWeight="bold"
              >
                Aadhaar Card
              </Typography>

              <Typography mt={2}>
                AI Confidence
              </Typography>

              <Typography
                fontWeight="bold"
                color="green"
              >
                98.4%
              </Typography>

            </Paper>

          </Grid>

          {/* RIGHT SIDE */}

          <Grid size={{ xs: 12, md: 8 }}>
            <Grid container spacing={3}>

  <Grid size={{ xs: 12, md: 6 }}>
    <Card sx={{ borderRadius: 4, height: "100%" }}>
      <CardContent>

        <ScanText color="#16a34a" size={35} />

        <Typography
          variant="h6"
          mt={2}
        >
          OCR Extraction
        </Typography>

        <Typography color="gray" mt={1}>
          Successfully extracted all text from the uploaded document.
        </Typography>

        <Chip
          label="98.4% Confidence"
          color="success"
          sx={{ mt: 2 }}
        />

      </CardContent>
    </Card>
  </Grid>

  <Grid size={{ xs: 12, md: 6 }}>
    <Card sx={{ borderRadius: 4, height: "100%" }}>
      <CardContent>

        <Database color="#2563eb" size={35} />

        <Typography
          variant="h6"
          mt={2}
        >
          Metadata Validation
        </Typography>

        <Typography color="gray" mt={1}>
          Metadata matches the original document source.
        </Typography>

        <Chip
          label="Verified"
          color="primary"
          sx={{ mt: 2 }}
        />

      </CardContent>
    </Card>
  </Grid>

  <Grid size={{ xs: 12, md: 6 }}>
    <Card sx={{ borderRadius: 4, height: "100%" }}>
      <CardContent>

        <ShieldAlert color="#f59e0b" size={35} />

        <Typography
          variant="h6"
          mt={2}
        >
          Tamper Detection
        </Typography>

        <Typography color="gray" mt={1}>
          No manipulated regions detected in the document.
        </Typography>

        <Chip
          label="No Forgery Found"
          color="success"
          sx={{ mt: 2 }}
        />

      </CardContent>
    </Card>
  </Grid>

  <Grid size={{ xs: 12, md: 6 }}>
    <Card sx={{ borderRadius: 4, height: "100%" }}>
      <CardContent>

        <Blocks color="#9333ea" size={35} />

        <Typography
          variant="h6"
          mt={2}
        >
          Blockchain Audit
        </Typography>

        <Typography color="gray" mt={1}>
          Verification hash securely stored on Hyperledger Fabric.
        </Typography>

        <Chip
          label="Stored Successfully"
          color="secondary"
          sx={{ mt: 2 }}
        />

      </CardContent>
    </Card>
  </Grid>

</Grid>

<Paper
  sx={{
    mt: 4,
    p: 4,
    borderRadius: 4,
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

  <Divider sx={{ my: 4 }} />

  <Typography
    variant="h6"
    gutterBottom
  >
    Final AI Decision
  </Typography>

  <Typography mt={2}>
    ✔ OCR completed successfully.
  </Typography>

  <Typography>
    ✔ Metadata verified.
  </Typography>

  <Typography>
    ✔ QR Code validated.
  </Typography>

  <Typography>
    ✔ Digital signature verified.
  </Typography>

  <Typography>
    ✔ Blockchain hash generated.
  </Typography>

  <Typography
    mt={2}
    color="green"
    fontWeight="bold"
  >
    Overall Decision: VERIFIED
  </Typography>

  <Box
    sx={{
      mt: 4,
      display: "flex",
      gap: 2,
      flexWrap: "wrap",
    }}
  >

    <Button
      variant="contained"
      color="success"
    >
      Approve
    </Button>

    <Button
      variant="contained"
      color="warning"
    >
      Manual Review
    </Button>

    <Button
      variant="contained"
      color="error"
    >
      Reject
    </Button>

  </Box>

</Paper>

          </Grid>

        </Grid>

      </Container>

    </>
  );

}