import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  TextField,
  Typography,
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
          boxShadow: 5,
        }}
      >
        <CardContent>

          <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
          >
            <ShieldCheck
              size={60}
              color="#0F9D58"
            />

            <Typography
              variant="h4"
              fontWeight="bold"
              mt={2}
            >
              PixelProof
            </Typography>

            <Typography
              color="gray"
              mb={4}
            >
              AI Document Verification Platform
            </Typography>
          </Box>

          <TextField
            fullWidth
            label="Email"
            margin="normal"
          />

          <TextField
            fullWidth
            type="password"
            label="Password"
            margin="normal"
          />

          <Button
            fullWidth
            variant="contained"
            sx={{
              mt: 3,
              background: "#0F9D58",
              py: 1.5,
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