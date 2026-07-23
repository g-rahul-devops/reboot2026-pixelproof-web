import {
  Container,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
} from "@mui/material";

import { ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Login() {

  const navigate = useNavigate();

  return (
    <Container
      maxWidth="sm"
      sx={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Card
        sx={{
          width: "100%",
          p: 4,
          borderRadius: 4,
        }}
      >
        <CardContent>

          <ShieldCheck
            size={60}
            color="#16a34a"
          />

          <Typography
            variant="h4"
            fontWeight="bold"
            mt={2}
          >
            PixelProof
          </Typography>

          <Typography color="gray" mb={4}>
            AI Document Verification Platform
          </Typography>

          <TextField
            label="Email"
            fullWidth
            margin="normal"
          />

          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
          />

          <Button
            variant="contained"
            fullWidth
            sx={{
              mt: 3,
              bgcolor: "#16a34a",
            }}
            onClick={() => navigate("/dashboard")}
          >
            Login
          </Button>

        </CardContent>
      </Card>
    </Container>
  );
}