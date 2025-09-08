import React, { useMemo, useState } from "react";
import {
  Container,
  Typography,
  Paper,
  Stack,
  TextField,
  InputLabel,
  MenuItem,
  FormControl,
  Select,
  Button,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Chip,
} from "@mui/material";
import { useProducts } from "../context/ProductsContext"; // ✅ shared context

export default function Products() {
  // ✅ Get products from context
  const { products } = useProducts();

  const [q, setQ] = useState("");
  const [category, setCategory] = useState("All");
  const [stockStatus, setStockStatus] = useState("All");

  // ✅ Categories from actual product list
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(products.map((p) => p.category)))],
    [products]
  );

  // ✅ Apply filters
  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesName =
        p.name.toLowerCase().includes(q.toLowerCase()) ||
        p.id.toLowerCase().includes(q.toLowerCase());
      const matchesCat = category === "All" || p.category === category;
      const isLow = p.stock <= p.reorderPoint && p.stock > 0;
      const isOut = p.stock === 0;
      const matchesStatus =
        stockStatus === "All" ||
        (stockStatus === "Low" && isLow) ||
        (stockStatus === "Out" && isOut);
      return matchesName && matchesCat && matchesStatus;
    });
  }, [q, category, stockStatus, products]);

  return (
    <Container sx={{ mt: 3 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Products
      </Typography>

      {/* 🔍 Filters */}
      <Paper sx={{ p: 2, mb: 2 }}>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
          <TextField
            label="Search by name or ID"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <FormControl sx={{ minWidth: 160 }}>
            <InputLabel>Category</InputLabel>
            <Select
              value={category}
              label="Category"
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((c) => (
                <MenuItem key={c} value={c}>
                  {c}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl sx={{ minWidth: 160 }}>
            <InputLabel>Stock Status</InputLabel>
            <Select
              value={stockStatus}
              label="Stock Status"
              onChange={(e) => setStockStatus(e.target.value)}
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Low">Low stock</MenuItem>
              <MenuItem value="Out">Out of stock</MenuItem>
            </Select>
          </FormControl>
          <Button
            variant="contained"
            onClick={() => {
              setQ("");
              setCategory("All");
              setStockStatus("All");
            }}
          >
            Clear
          </Button>
        </Stack>
      </Paper>

      {/* 📦 Product table */}
      <TableContainer component={Paper}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Supplier</TableCell>
              <TableCell align="right">Stock</TableCell>
              <TableCell align="right">Reorder Point</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filtered.map((p) => {
              const isLow = p.stock <= p.reorderPoint && p.stock > 0;
              const isOut = p.stock === 0;
              return (
                <TableRow key={p.id} hover>
                  <TableCell>{p.id}</TableCell>
                  <TableCell>{p.name}</TableCell>
                  <TableCell>{p.category}</TableCell>
                  <TableCell>{p.supplier}</TableCell>
                  <TableCell align="right">{p.stock}</TableCell>
                  <TableCell align="right">{p.reorderPoint}</TableCell>
                  <TableCell>
                    {isOut ? (
                      <Chip label="Out of Stock" color="error" size="small" />
                    ) : isLow ? (
                      <Chip label="Low Stock" color="warning" size="small" />
                    ) : (
                      <Chip label="OK" color="success" size="small" />
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No products found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}
