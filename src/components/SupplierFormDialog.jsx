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

  useEffect(() => {
    setForm(
      user
        ? {
            _id: user._id ?? null,
            fullName: user.fullName ?? "",
            username: user.username ?? "",
            email: user.email ?? "",
            phone: user.phone ?? "",
            role: user.role ?? "Staff",
            status: user.status ?? "Active",
            password: "", // keep empty when editing
          }
        : initial
    );
    setErrors({});
  }, [user, open]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const val =
      name === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value;
    setForm((prev) => ({ ...prev, [name]: val }));
  };

  const validate = () => {
    const temp = {};
    temp.fullName = form.fullName.trim() ? "" : "Full name is required";
    temp.username = form.username.trim() ? "" : "Username is required";

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    temp.email = emailOk ? "" : "Valid email required";

    const phoneOk = /^[0-9]{10}$/.test(form.phone.trim());
    temp.phone = phoneOk ? "" : "Phone must be 10 digits";

    if (!form._id) {
      temp.password = form.password.trim()
        ? ""
        : "Password is required when creating a user";
    }

    setErrors(temp);
    return Object.values(temp).every((x) => x === "");
  };

  const handleSubmit = () => {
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

    onSave(form._id ? { _id: form._id, ...payload } : payload);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>{form._id ? "Edit User" : "Add User"}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 2 }}>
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
            type="email"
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
            type="tel"
            value={form.phone}
            onChange={handleChange}
            fullWidth
            required
            inputProps={{ maxLength: 10 }}
            error={!!errors.phone}
            helperText={errors.phone}
          />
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
          {!form._id && (
            <TextField
              label="Password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              fullWidth
              required
              error={!!errors.password}
              helperText={errors.password}
            />
          )}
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
