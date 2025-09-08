import React, { useEffect, useState, useMemo } from "react";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../services/api";
import {
  Container,
  Paper,
  Typography,
  TextField,
  CircularProgress,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Chip,
  Stack,
  Button,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load products from API
  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await getProducts();
        console.log("Products API response:", res.data);
        // 👇 check your backend shape
        if (Array.isArray(res.data)) {
          setProducts(res.data);
        } else if (res.data.products) {
          setProducts(res.data.products);
        } else {
          throw new Error("Unexpected products response");
        }
      } catch (err) {
        console.error(err);
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  // Search filter
  const filtered = useMemo(() => {
    return products.filter((p) => {
      const q = search.toLowerCase();
      return (
        p.name?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q)
      );
    });
  }, [products, search]);

  // Delete product
  async function handleDelete(id) {
    if (!window.confirm("Delete this product?")) return;
    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete product");
    }
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >
          <Typography variant="h5">Products</Typography>
          <Button
            variant="contained"
            size="small"
            onClick={() => alert("TODO: open Add Product modal")}
          >
            + Add Product
          </Button>
        </Stack>

        <TextField
          label="Search products"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          fullWidth
          margin="normal"
        />

        {loading ? (
          <Stack alignItems="center" p={3}>
            <CircularProgress />
          </Stack>
        ) : error ? (
          <Typography color="error">{error}</Typography>
        ) : filtered.length === 0 ? (
          <Typography>No products found</Typography>
        ) : (
          <List>
            {filtered.map((p) => (
              <ListItem key={p._id} divider>
                <ListItemText
                  primary={`${p.name} (${p.category || "Uncategorized"})`}
                  secondary={`Stock: ${p.stock}`}
                />
                <ListItemSecondaryAction>
                  {p.stock < 5 && (
                    <Chip
                      label="Low stock"
                      color="warning"
                      size="small"
                      sx={{ mr: 1 }}
                    />
                  )}
                  <IconButton
                    edge="end"
                    onClick={() => alert("TODO: open Edit form")}
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton edge="end" onClick={() => handleDelete(p._id)}>
                    <DeleteIcon />
                  </IconButton>
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>
        )}
      </Paper>
    </Container>
  );
}
