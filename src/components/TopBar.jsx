import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function TopBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <AppBar position="static">
      <Toolbar sx={{ display: "flex", gap: 2 }}>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Telecom Inventory
        </Typography>
        {user ? (
          <Stack direction="row" spacing={1}>
            <Button color="inherit" component={Link} to="/dashboard">
              Dashboard
            </Button>
            <Button color="inherit" component={Link} to="/products">
              Products
            </Button>
            <Button color="inherit" component={Link} to="/suppliers">
              Suppliers
            </Button>
            <Button color="inherit" component={Link} to="/transactions">
              Transactions
            </Button>
            <Button color="inherit" component={Link} to="/alerts">
              Alerts
            </Button>
            {user.role === "Admin" && (
              <Button color="inherit" component={Link} to="/users">
                Users
              </Button>
            )}
            <Button color="inherit" onClick={handleLogout}>
              Logout ({user.role})
            </Button>
          </Stack>
        ) : null}{" "}
        {/* 👈 removed the Login button */}
      </Toolbar>
    </AppBar>
  );
}
