import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
} from "@mui/material";

import { ShieldCheck } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const users = [
    {
      username: "admin",
      password: "admin123",
      role: "Admin",
      empId: "EMP0001",
    },
    {
      username: "hr",
      password: "hr123",
      role: "HR",
      empId: "EMP0002",
    },
    {
      username: "user1",
      password: "user123",
      role: "User",
      empId: "EMP0003",
    },
       {
      username: "user2",
      password: "user123",
      role: "User",
      empId: "EMP0003",
    },
  ];

  const handleLogin = () => {
    const user = users.find(
      (u) =>
        u.username === username &&
        u.password === password
    );

    if (!user) {
      alert("Invalid Username or Password");
      return;
    }

    localStorage.setItem("username", user.username);
    localStorage.setItem("role", user.role);
    localStorage.setItem("empId", user.empId);

    navigate("/dashboard");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#0f172a,#1e293b,#2563eb)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Card
        sx={{
          width: 430,
          p: 4,
          borderRadius: 4,
          boxShadow: 8,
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
              color="text.secondary"
              mb={4}
              sx={{ fontStyle: "italic" }}
            >
              Trust every document before trusting the candidate
            </Typography>
          </Box>

          <TextField
            fullWidth
            label="Username"
            margin="normal"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <TextField
            fullWidth
            type="password"
            label="Password"
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button
            fullWidth
            variant="contained"
            sx={{
              mt: 3,
              py: 1.5,
              background: "#0F9D58",
            }}
            onClick={handleLogin}
          >
            Login
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}