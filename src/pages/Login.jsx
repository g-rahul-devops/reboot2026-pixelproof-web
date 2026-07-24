import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  MenuItem,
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
      <Container maxWidth="sm">
        <Card
          sx={{
            borderRadius: 5,
            p: 2,
            boxShadow: 10,
          }}
        >
          <CardContent>

            <Box
              display="flex"
              justifyContent="center"
              mb={3}
            >
              <ShieldCheck
                size={70}
                color="#2563eb"
              />
            </Box>

            <Typography
              variant="h4"
              textAlign="center"
              fontWeight="bold"
            >
              PixelProof
            </Typography>

            <Typography
              textAlign="center"
              color="text.secondary"
              mb={4}
            >
              AI Powered Digital Document Verification
            </Typography>

            <TextField
              fullWidth
              label="Username"
              margin="normal"
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
            />

            <TextField
              fullWidth
              label="Password"
              type="password"
              margin="normal"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

            <TextField
              select
              fullWidth
              label="Role"
              margin="normal"
              value={role}
              onChange={(e) =>
                setRole(e.target.value)
              }
            >
              <MenuItem value="Admin">
                Admin
              </MenuItem>

              <MenuItem value="HR">
                HR
              </MenuItem>

              <MenuItem value="Viewer">
                Viewer
              </MenuItem>
            </TextField>

            <Button
              fullWidth
              variant="contained"
              sx={{
                mt: 4,
                height: 50,
                borderRadius: 3,
              }}
              onClick={handleLogin}
            >
              Login
            </Button>

            <Typography
              mt={4}
              textAlign="center"
              color="text.secondary"
            >
              Demo Credentials
            </Typography>

            <Typography
              textAlign="center"
              fontSize={14}
            >
              Admin → admin / admin123
            </Typography>

            <Typography
              textAlign="center"
              fontSize={14}
            >
              HR → hr / hr123
            </Typography>

            <Typography
              textAlign="center"
              fontSize={14}
            >
              Viewer → viewer / viewer123
            </Typography>

          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}