import React, { useMemo } from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  List,
  ListItem,
  ListItemText,
  Divider,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useProducts } from "../context/ProductsContext";
// 🔹 If you have contexts for users/suppliers, import them too
// import { useUsers } from "../context/UsersContext";
// import { useSuppliers } from "../context/SuppliersContext";

export default function Dashboard() {
  const { user } = useAuth();
  const { products, transactions } = useProducts();
  // const { users } = useUsers();
  // const { suppliers } = useSuppliers();
  const navigate = useNavigate();

  // 📊 Inventory stats
  const stats = useMemo(() => {
    const total = products.length;
    const low = products.filter(
      (p) => p.stock <= p.reorderPoint && p.stock > 0
    ).length;
    const out = products.filter((p) => p.stock === 0).length;

    // Mock users/suppliers count until backend/context ready
    const usersCount = 12; // replace with users.length
    const suppliersCount = 5; // replace with suppliers.length

    return { total, low, out, usersCount, suppliersCount };
  }, [products]);

  return (
    <Container sx={{ mt: 3 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Welcome {user?.name || "User"} 👋
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Quick overview of your Telecom Inventory
      </Typography>

      {/* 📊 Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Users */}
        <Grid item xs={12} md={3}>
          <Card
            sx={{ borderLeft: "6px solid #1976d2", cursor: "pointer" }}
            onClick={() => navigate("/users")}
          >
            <CardContent>
              <Typography variant="h6">Total Users</Typography>
              <Typography variant="h4">{stats.usersCount}</Typography>
              <Chip label="System Users" color="primary" sx={{ mt: 1 }} />
            </CardContent>
          </Card>
        </Grid>

        {/* Suppliers */}
        <Grid item xs={12} md={3}>
          <Card
            sx={{ borderLeft: "6px solid #0288d1", cursor: "pointer" }}
            onClick={() => navigate("/suppliers")}
          >
            <CardContent>
              <Typography variant="h6">Suppliers</Typography>
              <Typography variant="h4">{stats.suppliersCount}</Typography>
              <Chip label="Registered Suppliers" color="info" sx={{ mt: 1 }} />
            </CardContent>
          </Card>
        </Grid>

        {/* Products */}
        <Grid item xs={12} md={2}>
          <Card
            sx={{ borderLeft: "6px solid #1976d2", cursor: "pointer" }}
            onClick={() => navigate("/products")}
          >
            <CardContent>
              <Typography variant="h6">Total Products</Typography>
              <Typography variant="h4">{stats.total}</Typography>
              <Chip
                label="All items in system"
                color="primary"
                sx={{ mt: 1 }}
              />
            </CardContent>
          </Card>
        </Grid>

        {/* Low Stock */}
        <Grid item xs={12} md={2}>
          <Card
            sx={{ borderLeft: "6px solid #ed6c02", cursor: "pointer" }}
            onClick={() => navigate("/products")}
          >
            <CardContent>
              <Typography variant="h6">Low Stock</Typography>
              <Typography variant="h4">{stats.low}</Typography>
              <Chip label="Needs restocking" color="warning" sx={{ mt: 1 }} />
            </CardContent>
          </Card>
        </Grid>

        {/* Out of Stock */}
        <Grid item xs={12} md={2}>
          <Card
            sx={{ borderLeft: "6px solid #d32f2f", cursor: "pointer" }}
            onClick={() => navigate("/products")}
          >
            <CardContent>
              <Typography variant="h6">Out of Stock</Typography>
              <Typography variant="h4">{stats.out}</Typography>
              <Chip label="Critical alert" color="error" sx={{ mt: 1 }} />
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* 🕒 Recent Transactions */}
      <Typography variant="h6" sx={{ mb: 2 }}>
        Recent Transactions
      </Typography>
      <Card>
        <List>
          {transactions.length === 0 && (
            <ListItem>
              <ListItemText primary="No recent transactions yet" />
            </ListItem>
          )}
          {transactions.slice(0, 5).map((t, index) => (
            <React.Fragment key={t.id}>
              <ListItem
                secondaryAction={
                  <Chip
                    label={t.type === "in" ? "Stock In" : "Stock Out"}
                    color={t.type === "in" ? "success" : "error"}
                    size="small"
                  />
                }
              >
                <ListItemText
                  primary={`${t.qty} × ${t.productName}`}
                  secondary={`On ${t.date}`}
                />
              </ListItem>
              {index < Math.min(transactions.length, 5) - 1 && <Divider />}
            </React.Fragment>
          ))}
        </List>
      </Card>
    </Container>
  );
}
