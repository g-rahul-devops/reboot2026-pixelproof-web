import { useState } from "react";
import { useNavigate } from "react-router-dom";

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

export default function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Viewer");

  const users = [
    {
      username: "admin",
      password: "admin123",
      role: "Admin",
    },
    {
      username: "hr",
      password: "hr123",
      role: "HR",
    },
    {
      username: "viewer",
      password: "viewer123",
      role: "Viewer",
    },
  ];

  const handleLogin = () => {
    const user = users.find(
      (u) =>
        u.username === username &&
        u.password === password &&
        u.role === role
    );

    if (!user) {
      alert("Invalid Username, Password or Role");
      return;
    }

    localStorage.setItem("username", user.username);
    localStorage.setItem("role", user.role);

    navigate("/dashboard");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#0f172a,#1e293b,#2563eb)",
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