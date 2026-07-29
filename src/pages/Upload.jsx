import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { addVerification } from "../data/verificationStore";
import {
  uploadAndVerifyDocument,
  mapDecisionToStatus,
  mapStatusToRisk,
} from "../api/documentApi";

import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  LinearProgress,
  Paper,
  Typography,
} from "@mui/material";

import {
  UploadCloud,
  FileText,
  Trash2,
} from "lucide-react";

export default function Upload() {

  const navigate = useNavigate();

  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleUpload = (e) => {
    const selectedFiles = Array.from(e.target.files);

    if (selectedFiles.length > 0) {
      setFiles((prev) => [...prev, ...selectedFiles]);
      setErrorMessage("");
    }
  };

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const handleVerify = async () => {
    if (files.length === 0) {
      setErrorMessage("Please upload at least one document.");
      return;
    }

    setLoading(true);
    setErrorMessage("");

    const empId =
      localStorage.getItem("empId") ||
      "EMP" + Math.floor(1000 + Math.random() * 9000);

    try {
      const verifications = await Promise.all(
        files.map(async (file) => {
          const response = await uploadAndVerifyDocument(file);
          const status = mapDecisionToStatus(response.decision);
          return {
            id: response.documentId ||
              "PP-" + Date.now() + Math.floor(Math.random() * 1000),
            employeeId: empId,
            candidate: file.name.split(".")[0],
            document: file.name,
            status,
            risk: mapStatusToRisk(status),
            confidence: "98.4%",
            score: response.fingerprint || "N/A",
            date: new Date().toLocaleDateString(),
            uploadedBy: localStorage.getItem("username"),
            documentId: response.documentId,
            fingerprint: response.fingerprint,
          };
        })
      );

      if (localStorage.getItem("role") === "User") {
        verifications.forEach((item) => addVerification(item));
        navigate("/dashboard");
      } else {
        navigate("/processing", { state: { verifications } });
      }
    } catch (err) {
      if (err.status === 500) {
        setErrorMessage("Document upload failed.");
      } else {
        setErrorMessage("Upload failed: " + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <Container maxWidth="sm" sx={{ mt: 5, mb: 5 }}>

        <Typography
          variant="h4"
          fontWeight="bold"
          align="center"
          sx={{ mb: 5 }}
        >
          Upload Document
        </Typography>

        <Box sx={{ width: "100%", mx: "auto" }}>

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
                  Uploading &amp; Verifying — please wait...
                </Typography>

                <LinearProgress
                  sx={{
                    mt: 2,
                    height: 10,
                    borderRadius: 5,
                  }}
                />

              </Box>

            )}

            <Button
              fullWidth
              variant="contained"
              size="large"
              sx={{ mt: 4 }}
              onClick={handleVerify}
              disabled={loading}
            >
              Verify Document
            </Button>

            {errorMessage && (
              <Typography
                role="alert"
                color="error"
                align="center"
                sx={{ mt: 2, fontWeight: 600 }}
              >
                {errorMessage}
              </Typography>
            )}

        </Box>

      </Container>

    </>
  );
}