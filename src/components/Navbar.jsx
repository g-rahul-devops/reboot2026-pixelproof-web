import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import {
  AppBar,
  Avatar,
  Badge,
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  Bell,
  UserCircle2,
} from "lucide-react";

export default function Navbar() {

  const navigate = useNavigate();
  const location = useLocation();

  const role = localStorage.getItem("role") || "Viewer";
  const username = localStorage.getItem("username") || "User";

  const [anchorEl, setAnchorEl] = useState(null);
  const [notificationAnchor, setNotificationAnchor] = useState(null);

  const openProfile = Boolean(anchorEl);
  const openNotifications = Boolean(notificationAnchor);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  const menuButton = (text, path) => (
    <Button
      color="inherit"
      onClick={() => navigate(path)}
      sx={{
        fontWeight: location.pathname === path ? "bold" : 500,
        borderBottom:
          location.pathname === path
            ? "2px solid white"
            : "none",
        borderRadius: 0,
      }}
    >
      {text}
    </Button>
  );

  return (
    <AppBar
      position="sticky"
      elevation={2}
    >
      <Toolbar>

        <Typography
          variant="h6"
          fontWeight="bold"
          sx={{
            flexGrow: 1,
            cursor: "pointer",
          }}
          onClick={() => navigate("/dashboard")}
        >
          PixelProof
        </Typography>

        {menuButton("Dashboard", "/dashboard")}

        {role !== "Viewer" &&
          menuButton("Upload", "/upload")}

        {menuButton("History", "/history")}

        {menuButton("Results", "/result")}

        {menuButton("Reports", "/reports")}

        {role === "Admin" &&
          menuButton("Analytics", "/analytics")}

        {menuButton("Audit Trail", "/audittrail")}

        <Tooltip title="Notifications">

          <IconButton
            color="inherit"
            onClick={(e) =>
              setNotificationAnchor(e.currentTarget)
            }
          >

            <Badge
              badgeContent={4}
              color="error"
            >
              <Bell size={22} />
            </Badge>

          </IconButton>

        </Tooltip>

        <Menu
          anchorEl={notificationAnchor}
          open={openNotifications}
          onClose={() => setNotificationAnchor(null)}
        >

          <MenuItem>
            ✅ Aadhaar verification completed
          </MenuItem>

          <MenuItem>
            ⛓ Blockchain hash stored
          </MenuItem>

          <MenuItem>
            ⚠ Passport needs manual review
          </MenuItem>

          <MenuItem>
            🤖 AI confidence updated
          </MenuItem>

        </Menu>

        <Box ml={2}>

          <Button
            color="inherit"
            onClick={(e) =>
              setAnchorEl(e.currentTarget)
            }
            startIcon={
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                }}
              >
                {username.charAt(0).toUpperCase()}
              </Avatar>
            }
          >
            {username}
          </Button>

          <Menu
            anchorEl={anchorEl}
            open={openProfile}
            onClose={() => setAnchorEl(null)}
          >

            <MenuItem>

              <UserCircle2
                size={18}
                style={{
                  marginRight: 10,
                }}
              />

              {role}

            </MenuItem>

            <MenuItem
              onClick={() => {
                navigate("/settings");
                setAnchorEl(null);
              }}
            >
              Settings
            </MenuItem>

            <MenuItem
              onClick={logout}
            >
              Logout
            </MenuItem>

          </Menu>

        </Box>

      </Toolbar>
    </AppBar>
  );
}