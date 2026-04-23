import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import SchoolIcon from "@mui/icons-material/School";
import {
  AppBar,
  Box,
  Button,
  Container,
  IconButton,
  Stack,
  Toolbar,
  Typography,
  Drawer,
} from "@mui/material";
import { useAlert } from "../context/AlertContext";
import { useAuth } from "../context/AuthContext";

const navItems = [
  { label: "Dashboard", path: "/" },
  { label: "Add Student", path: "/students/add" },
  { label: "Students List", path: "/students" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { logout, currentUser } = useAuth();
  const { showAlert } = useAlert();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    showAlert("Logged out successfully.", "success");
    navigate("/login");
  };

  const toggleDrawer = () => {
    setMobileOpen((previous) => !previous);
  };

  const handleNavigate = (label) => {
    showAlert(`Opening ${label}.`, "info");
    setMobileOpen(false);
  };

  if (!currentUser) {
    return null;
  }

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: "rgba(15, 23, 42, 0.92)",
          backdropFilter: "blur(12px)",
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
            <Stack direction="row" spacing={1.2} alignItems="center">
              <SchoolIcon sx={{ color: "secondary.main" }} />
              <Typography variant="h6">School Management</Typography>
            </Stack>

            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              sx={{ display: { xs: "none", md: "flex" } }}
            >
              {navItems.map((item) => (
                <Button
                  key={item.path}
                  component={RouterLink}
                  to={item.path}
                  color="inherit"
                  onClick={() => handleNavigate(item.label)}
                >
                  {item.label}
                </Button>
              ))}
              <Button variant="contained" color="secondary" onClick={handleLogout}>
                Logout
              </Button>
            </Stack>

            <IconButton
              color="inherit"
              onClick={toggleDrawer}
              sx={{ display: { xs: "inline-flex", md: "none" } }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer anchor="right" open={mobileOpen} onClose={toggleDrawer}>
        <Box sx={{ width: 260, p: 2 }}>
          <Stack spacing={1.5}>
            {navItems.map((item) => (
              <Button
                key={item.path}
                component={RouterLink}
                to={item.path}
                onClick={() => handleNavigate(item.label)}
                variant="outlined"
              >
                {item.label}
              </Button>
            ))}
            <Button color="secondary" variant="contained" onClick={handleLogout}>
              Logout
            </Button>
          </Stack>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;
