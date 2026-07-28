import { Link as RouterLink } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";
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

        <Button component={RouterLink} to="/" color="inherit">
          Dashboard
        </Button>
        <Button component={RouterLink} to="/upload" color="inherit">
          Upload
        </Button>
        <Button component={RouterLink} to="/result" color="inherit">
          Results
        </Button>

      </Toolbar>
    </AppBar>
  );
}