import { AppBar, Toolbar, Typography, Box, Button } from "@mui/material";
import { ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <AppBar
      position="static"
      elevation={1}
      sx={{
        bgcolor: "white",
        color: "black",
      }}
    >
      <Toolbar>

        <ShieldCheck color="#16a34a" />

        <Typography
          variant="h6"
          sx={{
            ml: 1,
            fontWeight: 700,
            cursor: "pointer",
          }}
          onClick={() => navigate("/dashboard")}
        >
          PixelProof
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        <Button onClick={() => navigate("/dashboard")}>
          Dashboard
        </Button>

        <Button onClick={() => navigate("/upload")}>
          Upload
        </Button>

        <Button onClick={() => navigate("/result")}>
          Results
        </Button>

      </Toolbar>
    </AppBar>
  );
}