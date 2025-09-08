// src/pages/Suppliers.jsx
import React, { useEffect, useState, useMemo } from "react";
import {
  Paper,
  Typography,
  Button,
  TextField,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
} from "@mui/material";
import {
  getSuppliers,
  createSupplier,
  updateSupplier,
  deleteSupplier,
} from "../services/api";
import SupplierFormDialog from "../components/SupplierFormDialog";

export default function Suppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [open, setOpen] = useState(false);
  const [editSupplier, setEditSupplier] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSuppliers();
  }, []);

  async function loadSuppliers() {
    setLoading(true);
    try {
      const list = await getSuppliers();
      setSuppliers(Array.isArray(list) ? list : []);
    } catch (err) {
      console.error("Failed to load suppliers", err);
      setSuppliers([]);
    } finally {
      setLoading(false);
    }
  }

  const handleSave = async (payload) => {
    try {
      if (payload._id) {
        const id = payload._id;
        const { _id, ...updateData } = payload;
        const updated = await updateSupplier(id, updateData);
        setSuppliers((prev) =>
          prev.map((s) => (String(s._id ?? s.id) === String(id) ? updated : s))
        );
        return updated;
      } else {
        const created = await createSupplier(payload);
        setSuppliers((prev) => [...prev, created]);
        return created;
      }
    } catch (err) {
      console.error("Supplier save failed:", err);
      throw err;
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this supplier?"))
      return;
    try {
      await deleteSupplier(id);
      setSuppliers((prev) =>
        prev.filter((s) => String(s._id ?? s.id) !== String(id))
      );
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete supplier.");
    }
  };

  const filteredSuppliers = useMemo(() => {
    const q = search.toLowerCase();
    return suppliers.filter(
      (s) =>
        (s.name || "").toLowerCase().includes(q) ||
        (s.email || "").toLowerCase().includes(q) ||
        (s.phone || "").toLowerCase().includes(q)
    );
  }, [suppliers, search]);

  return (
    <div style={{ padding: 20 }}>
      <Typography variant="h4" gutterBottom>
        Suppliers
      </Typography>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <TextField
          label="Search suppliers"
          variant="outlined"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: 320 }}
        />
        <Button variant="contained" onClick={() => setOpen(true)}>
          + Add Supplier
        </Button>
      </div>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredSuppliers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No suppliers found
                </TableCell>
              </TableRow>
            ) : (
              filteredSuppliers.map((s) => (
                <TableRow key={s._id ?? s.id}>
                  <TableCell>{s.name}</TableCell>
                  <TableCell>{s.email}</TableCell>
                  <TableCell>{s.phone}</TableCell>
                  <TableCell>{s.status}</TableCell>
                  <TableCell>
                    <Button
                      variant="contained"
                      color="warning"
                      size="small"
                      onClick={() => {
                        setEditSupplier(s);
                        setOpen(true);
                      }}
                      style={{ marginRight: 8 }}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                      onClick={() => handleDelete(s._id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {open && (
        <SupplierFormDialog
          open={open}
          onClose={() => {
            setOpen(false);
            setEditSupplier(null);
          }}
          onSave={handleSave}
          supplier={editSupplier}
        />
      )}
    </div>
  );
}
