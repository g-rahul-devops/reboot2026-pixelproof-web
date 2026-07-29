import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { addVerification } from "../data/verificationStore";
import {
  Box,
  Card,
  CardContent,
  CircularProgress,
  Container,
  LinearProgress,
  Typography,
} from "@mui/material";

import {
  Upload,
  ScanText,
  Database,
  ShieldAlert,
  BrainCircuit,
  Blocks,
  CheckCircle2,
  Fingerprint,
} from "lucide-react";

const steps = [
  {
    icon: <Upload color="#2563eb" />,
    title: "Uploading Document",
  },
  {
    icon: <Fingerprint color="#7c3aed" />,
    title: "Fingerprint Generation",
  },
  {
    icon: <Database color="#2563eb" />,
    title: "Metadata Extraction",
  },
  {
    icon: <ScanText color="#16a34a" />,
    title: "Running OCR Extraction",
  },
  {
    icon: <ShieldAlert color="#f59e0b" />,
    title: "Tampering Detection",
  },
  {
    icon: <BrainCircuit color="#7c3aed" />,
    title: "Risk Analysis",
  },
  {
    icon: <Blocks color="#dc2626" />,
    title: "Saving Blockchain Hash",
  },
  {
    icon: <CheckCircle2 color="#16a34a" />,
    title: "Verification Completed",
  },
];

export default function Processing() {
  const navigate = useNavigate();
  const location = useLocation();
  const role = localStorage.getItem("role");

  const verifications = location.state?.verifications || [];

  const [step, setStep] = useState(0);

  useEffect(() => {
    if (role !== "Admin" && role !== "HR") {
      navigate("/dashboard");
      return;
    }
  }, [role, navigate]);

  useEffect(() => {
  if (verifications.length === 0) {
    navigate("/upload");
    return;
  }

  if (step === steps.length) {

    const timer = setTimeout(() => {

      verifications.forEach((item) => {
        addVerification(item);
      });

      navigate("/result", {
        state: {
          verification: verifications[0],
        },
      });

    }, 1200);

    return () => clearTimeout(timer);
  }

  const timer = setTimeout(() => {
    setStep((prev) => prev + 1);
  }, 1200);

  return () => clearTimeout(timer);

}, [step, verifications, navigate]);

  return (
    <Container
      maxWidth="sm"
      sx={{
        mt: 10,
      }}
    >
      <Card
        sx={{
          borderRadius: 5,
          p: 3,
        }}
      >
        <CardContent>
          <Typography
            variant="h4"
            fontWeight="bold"
            align="center"
          >
            AI Verification Engine
          </Typography>

          <Typography
            align="center"
            color="gray"
            mb={4}
          >
            PixelProof Processing Pipeline
          </Typography>

          {steps.map((item, index) => (
            <Box
              key={index}
              sx={{
                display: "flex",
                alignItems: "center",
                mb: 3,
              }}
            >
              {item.icon}

              <Box
                sx={{
                  ml: 2,
                  flex: 1,
                }}
              >
                <Typography>{item.title}</Typography>

                {step > index ? (
                  <LinearProgress
                    variant="determinate"
                    value={100}
                    color="success"
                  />
                ) : step === index ? (
                  <>
                    <CircularProgress
                      size={20}
                      sx={{ mt: 1 }}
                    />

                    <LinearProgress
                      sx={{ mt: 1 }}
                    />
                  </>
                ) : (
                  <LinearProgress
                    variant="determinate"
                    value={0}
                  />
                )}
              </Box>
            </Box>
          ))}

          {step === steps.length && (
            <Typography
              align="center"
              mt={4}
              color="green"
              fontWeight="bold"
            >
              Redirecting to Verification Results...
            </Typography>
          )}
        </CardContent>
      </Card>
    </Container>
  );
}