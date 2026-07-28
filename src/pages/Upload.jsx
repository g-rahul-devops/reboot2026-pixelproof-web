import { useState } from "react";
import { useNavigate } from "react-router-dom";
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

  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleUpload = (e) => {
    if (e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const removeFile = () => {
    setFile(null);
    setProgress(0);
    setLoading(false);
  };

  const handleVerify = () => {

    if (!file) {
      alert("Please upload a document.");
      return;
    }

    setLoading(true);

    let value = 0;

    const timer = setInterval(() => {

      value += 10;
      setProgress(value);

      if (value >= 100) {

        clearInterval(timer);

        setTimeout(() => {

          navigate("/processing", {
            state: {
              fileName: file.name,
              fileUrl: URL.createObjectURL(file),
            },
          });

        }, 500);

      }

    }, 200);

  };

  return (
    <Typography
      variant="h3"
      sx={{ p: 5 }}
    >
      Upload Page
    </Typography>
  );
}