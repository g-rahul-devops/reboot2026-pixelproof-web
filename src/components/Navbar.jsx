import { AppBar, Toolbar, Typography, Box, Button } from "@mui/material";
import { ShieldCheck } from "lucide-react";

export default function Navbar() {
  return (
    <AppBar
      position="static"
      elevation={1}
      sx={{ bgcolor: "white", color: "black" }}
    >
      <Toolbar>

        <ShieldCheck color="#0F9D58" />

        <Typography
          variant="h6"
          sx={{ ml: 1, fontWeight: 700 }}
        >
          PixelProof
        </Typography>

        {menuButton("Dashboard", "/dashboard")}

        <Button>Dashboard</Button>
        <Button>Upload</Button>
        <Button>Results</Button>

      </Toolbar>
    </AppBar>
  );
}