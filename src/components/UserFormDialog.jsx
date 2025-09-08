// src/components/UserFormDialog.jsx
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
  CircularProgress,
  Typography,
} from "@mui/material";

export default function UserFormDialog({ open, onClose, onSave, user }) {
  const initial = {
    _id: null,
    fullName: "",
    username: "",
    email: "",
    phone: "",
    role: "Staff",
    status: "Active",
    password: "",
  };

  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    setForm(
      user
        ? {
            _id: user._id ?? user.id ?? null,
            fullName: user.fullName ?? "",
            username: user.username ?? "",
            email: user.email ?? "",
            phone: user.phone ?? "",
            role: user.role ?? "Staff",
            status: user.status ?? "Active",
            password: "",
          }
        : initial
    );
    setErrors({});
    setServerError("");
    setLoading(false);
  }, [user, open]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const val =
      name === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value;
    setForm((p) => ({ ...p, [name]: val }));
  };

  const validate = () => {
    const temp = {};
    temp.fullName = form.fullName.trim() ? "" : "Full name is required";
    temp.username = form.username.trim() ? "" : "Username is required";
    temp.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
      ? ""
      : "Valid email required";
    temp.phone = /^[0-9]{10}$/.test(form.phone.trim())
      ? ""
      : "Phone must be 10 digits";
    if (!form._id) {
      temp.password = form.password.trim() ? "" : "Password is required";
    }
    setErrors(temp);
    return Object.values(temp).every((x) => x === "");
  };

  // onSave is expected to return a Promise that resolves truthy on success
  const handleSubmit = async () => {
    if (!validate()) return;

    const payload = {
      fullName: form.fullName.trim(),
      username: form.username.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      role: form.role,
      status: form.status,
      ...(form.password ? { password: form.password.trim() } : {}),
    };

    try {
      await onSave(form._id ? { _id: form._id, ...payload } : payload);
      onClose();
    } catch (err) {
      console.error("Save failed:", err);
      alert("Failed to save user. Please check your input.");
    }
  };

  return (
    <Dialog open={open} onClose={() => !loading && onClose()} fullWidth>
      <DialogTitle>{form._id ? "Edit User" : "Add User"}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            label="Full Name"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            fullWidth
            required
            error={!!errors.fullName}
            helperText={errors.fullName}
          />
          <TextField
            label="Username"
            name="username"
            value={form.username}
            onChange={handleChange}
            fullWidth
            required
            error={!!errors.username}
            helperText={errors.username}
          />
          <TextField
            label="Email"
            name="email"
            value={form.email}
            onChange={handleChange}
            fullWidth
            required
            error={!!errors.email}
            helperText={errors.email}
          />
          <TextField
            label="Phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            fullWidth
            required
            inputProps={{ maxLength: 10 }}
            error={!!errors.phone}
            helperText={errors.phone}
          />
          {!form._id && (
            <TextField
              label="Password"
              name="password"
              value={form.password}
              onChange={handleChange}
              type="password"
              fullWidth
              required
              error={!!errors.password}
              helperText={errors.password}
            />
          )}
          <FormControl fullWidth>
            <InputLabel id="role-label">Role</InputLabel>
            <Select
              labelId="role-label"
              name="role"
              value={form.role}
              onChange={handleChange}
              label="Role"
            >
              <MenuItem value="Admin">Admin</MenuItem>
              <MenuItem value="Manager">Manager</MenuItem>
              <MenuItem value="Staff">Staff</MenuItem>
            </Select>
          </FormControl>
          <FormControl fullWidth>
            <InputLabel id="status-label">Status</InputLabel>
            <Select
              labelId="status-label"
              name="status"
              value={form.status}
              onChange={handleChange}
              label="Status"
            >
              <MenuItem value="Active">Active</MenuItem>
              <MenuItem value="Inactive">Inactive</MenuItem>
            </Select>
          </FormControl>

          {serverError && (
            <Typography color="error" variant="body2">
              {serverError}
            </Typography>
          )}
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={() => !loading && onClose()} disabled={loading}>
          Cancel
        </Button>
        <Button variant="contained" onClick={handleSubmit} disabled={loading}>
          {loading ? <CircularProgress size={20} /> : "Save"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
