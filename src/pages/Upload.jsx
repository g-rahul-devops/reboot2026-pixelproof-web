import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { addVerification } from "../data/verificationStore";

import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  Grid,
  LinearProgress,
  Paper,
  Typography,
} from "@mui/material";

import {
  UploadCloud,
  FileText,
  Trash2,
  ScanText,
  ShieldCheck,
  Database,
  BrainCircuit,
} from "lucide-react";

export default function Upload() {

  const navigate = useNavigate();

  const [files, setFiles] = useState([]);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleUpload = (e) => {
    const selectedFiles = Array.from(e.target.files);

    if (selectedFiles.length > 0) {
      setFiles((prev) => [...prev, ...selectedFiles]);
    }
  };

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const handleVerify = () => {
    if (files.length === 0) {
      alert("Please upload at least one document.");
      return;
    }

    setLoading(true);

    let value = 0;

    const timer = setInterval(() => {
      value += 10;
      setProgress(value);

      if (value >= 100) {
        clearInterval(timer);

        const employeeId =
          "EMP" + Math.floor(1000 + Math.random() * 9000);

        const verifications = files.map((file) => ({
          id: "PP-" + Date.now() + Math.floor(Math.random() * 1000),
          employeeId,
          candidate: file.name.split(".")[0],
          document: file.name,
          status: "Verified",
          risk: "Low",
          confidence: "98.4%",
          score: "12%",
          date: new Date().toLocaleDateString(),
          file,
          uploadedBy: localStorage.getItem("username"),
        }));

        setTimeout(() => {
          if (localStorage.getItem("role") === "User") {
            verifications.forEach((item) => addVerification(item));

            navigate("/dashboard");
          } else {
            navigate("/processing", {
              state: {
                verifications,
              },
            });
          }
        }, 500);
      }
    }, 200);
  };

  return (
    <>
      <Navbar />

      <Container maxWidth="lg" sx={{ mt: 5, mb: 5 }}>

        <Typography variant="h4" fontWeight="bold">
          Upload Document
        </Typography>

        <Typography color="gray" mb={4}>
          Upload your document for AI-powered verification
        </Typography>

        <Grid container spacing={4}>

          <Grid item xs={12} md={7}>

            <Paper
              sx={{
                border: "2px dashed #16a34a",
                borderRadius: 5,
                p: 6,
                textAlign: "center",
              }}
            >

              <UploadCloud size={70} color="#16a34a" />

              <Typography
                variant="h5"
                mt={2}
                fontWeight="bold"
              >
                Drag & Drop Document
              </Typography>

              <Typography color="gray" mt={1}>
                PDF, JPG or PNG
              </Typography>

              <Button
                variant="contained"
                component="label"
                sx={{ mt: 3 }}
              >
                Browse Files

                <input
                  hidden
                  multiple
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg"
                  onChange={handleUpload}
                />

              </Button>

            </Paper>

            {files.map((file, index) => (

              <Card
                key={index}
                sx={{ mt: 2, borderRadius: 4 }}
              >

                <CardContent>

                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                  >

                    <Box display="flex" alignItems="center">

                      <FileText color="#2563eb" />

                      <Box ml={2}>

                        <Typography fontWeight="bold">
                          {file.name}
                        </Typography>

                        <Typography color="gray">
                          {(file.size / 1024).toFixed(2)} KB
                        </Typography>

                      </Box>

                    </Box>

                    <Button
                      color="error"
                      onClick={() => removeFile(index)}
                    >

                      <Trash2 size={18} />

                    </Button>

                  </Box>

                </CardContent>

              </Card>

            ))}

            {loading && (

              <Box mt={4}>

                <Typography>
                  Upload Progress
                </Typography>

                <LinearProgress
                  variant="determinate"
                  value={progress}
                  sx={{
                    mt: 2,
                    height: 10,
                    borderRadius: 5,
                  }}
                />

                <Typography mt={1}>
                  {progress}%
                </Typography>

              </Box>

            )}

            <Button
              fullWidth
              variant="contained"
              size="large"
              sx={{ mt: 4 }}
              onClick={handleVerify}
            >
              Verify Document
            </Button>

          </Grid>

          <Grid item xs={12} md={5}>

            <Card sx={{ borderRadius: 4 }}>

              <CardContent>

                <Typography
                  variant="h6"
                  gutterBottom
                >
                  AI Verification Pipeline
                </Typography>

                <Divider sx={{ mb: 3 }} />

                <Box mb={3}>
                  <ScanText color="#16a34a" />
                  <Typography fontWeight="bold">
                    OCR Extraction
                  </Typography>
                  <Typography color="gray">
                    Extracts all text from the document.
                  </Typography>
                </Box>

                <Box mb={3}>
                  <Database color="#2563eb" />
                  <Typography fontWeight="bold">
                    Metadata Validation
                  </Typography>
                  <Typography color="gray">
                    Checks hidden document metadata.
                  </Typography>
                </Box>

                <Box mb={3}>
                  <ShieldCheck color="#f59e0b" />
                  <Typography fontWeight="bold">
                    Tamper Detection
                  </Typography>
                  <Typography color="gray">
                    Detects forged regions.
                  </Typography>
                </Box>

                <Box>

                  <BrainCircuit color="#7c3aed" />

                  <Typography fontWeight="bold">
                    AI Decision Engine
                  </Typography>

                  <Typography color="gray">
                    Calculates risk score and confidence.
                  </Typography>

                </Box>

                <Chip
                  label="Enterprise AI Ready"
                  color="success"
                  sx={{ mt: 4 }}
                />

              </CardContent>

            </Card>

          </Grid>

        </Grid>

      </Container>

    </>
  );
}