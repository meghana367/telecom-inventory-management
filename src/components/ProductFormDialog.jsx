import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Stack,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
} from "@mui/material";

export default function ProductFormDialog({ open, onClose, onSave, product }) {
  const [form, setForm] = useState(
    product || {
      _id: null,
      name: "",
      sku: "",
      category: "",
      price: "",
      quantity: "",
    }
  );

  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(
      product || {
        _id: null,
        name: "",
        sku: "",
        category: "",
        price: "",
        quantity: "",
      }
    );
    setErrors({});
  }, [product, open]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    let temp = {};
    temp.name = form.name ? "" : "Product name is required";
    temp.sku = form.sku ? "" : "SKU is required";
    temp.category = form.category ? "" : "Category is required";
    temp.price =
      form.price && !isNaN(form.price) ? "" : "Valid price is required";
    temp.quantity =
      form.quantity && !isNaN(form.quantity)
        ? ""
        : "Valid quantity is required";

    setErrors(temp);
    return Object.values(temp).every((x) => x === "");
  };

  const handleSubmit = () => {
    if (validate()) {
      onSave({
        ...form,
        price: Number(form.price),
        quantity: Number(form.quantity),
      });
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>{form._id ? "Edit Product" : "Add Product"}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 2 }}>
          <TextField
            label="Product Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            fullWidth
            required
            error={!!errors.name}
            helperText={errors.name}
          />
          <TextField
            label="SKU"
            name="sku"
            value={form.sku}
            onChange={handleChange}
            fullWidth
            required
            error={!!errors.sku}
            helperText={errors.sku}
          />
          <FormControl fullWidth required error={!!errors.category}>
            <InputLabel>Category</InputLabel>
            <Select
              name="category"
              value={form.category}
              onChange={handleChange}
              label="Category"
            >
              <MenuItem value="Networking">Networking</MenuItem>
              <MenuItem value="Security">Security</MenuItem>
              <MenuItem value="Hardware">Hardware</MenuItem>
              <MenuItem value="Software">Software</MenuItem>
            </Select>
            <FormHelperText>{errors.category}</FormHelperText>
          </FormControl>
          <TextField
            label="Price"
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
            fullWidth
            required
            error={!!errors.price}
            helperText={errors.price}
          />
          <TextField
            label="Quantity"
            name="quantity"
            type="number"
            value={form.quantity}
            onChange={handleChange}
            fullWidth
            required
            error={!!errors.quantity}
            helperText={errors.quantity}
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}
