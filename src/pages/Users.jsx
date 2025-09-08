// src/pages/Users.jsx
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
import UserFormDialog from "../components/UserFormDialog";
import { getUsers, createUser, updateUser, deleteUser } from "../services/api";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [open, setOpen] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    setLoading(true);
    try {
      const list = await getUsers();
      setUsers(Array.isArray(list) ? list : []);
    } catch (err) {
      console.error("Failed to load users", err);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }

  // onSave returns the created/updated object (or throws)
  const handleSave = async (userPayload) => {
    // userPayload is either { _id, ... } or {...}
    try {
      if (userPayload._id) {
        // update
        const id = userPayload._id;
        const { _id, ...updateData } = userPayload;
        const updated = await updateUser(id, updateData);
        // replace in list
        setUsers((prev) =>
          prev.map((u) => (String(u._id ?? u.id) === String(id) ? updated : u))
        );
        return updated;
      } else {
        // create
        const created = await createUser(userPayload);
        setUsers((prev) => [...prev, created]);
        return created;
      }
    } catch (err) {
      // bubble up so dialog can show error
      console.error("User save failed:", err);
      throw err;
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await deleteUser(id);
      setUsers((prev) =>
        prev.filter((u) => String(u._id ?? u.id) !== String(id))
      );
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete user.");
    }
  };

  const filteredUsers = useMemo(() => {
    const q = search?.toLowerCase?.() ?? "";
    return users.filter(
      (u) =>
        (u.fullName || "").toLowerCase().includes(q) ||
        (u.username || "").toLowerCase().includes(q) ||
        (u.email || "").toLowerCase().includes(q)
    );
  }, [users, search]);

  return (
    <div style={{ padding: 20 }}>
      <Typography variant="h4" gutterBottom>
        Users
      </Typography>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <TextField
          label="Search users"
          variant="outlined"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: 320 }}
        />
        <Button variant="contained" onClick={() => setOpen(true)}>
          + Add User
        </Button>
      </div>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Full Name</TableCell>
              <TableCell>Username</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Role</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredUsers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No users found
                </TableCell>
              </TableRow>
            ) : (
              filteredUsers.map((u) => (
                <TableRow key={u._id ?? u.id}>
                  <TableCell>{u.fullName}</TableCell>
                  <TableCell>{u.username}</TableCell>
                  <TableCell>{u.email}</TableCell>
                  <TableCell>{u.phone}</TableCell>
                  <TableCell>{u.role}</TableCell>
                  <TableCell>{u.status}</TableCell>
                  <TableCell>
                    <Button
                      variant="contained"
                      color="warning"
                      size="small"
                      onClick={() => {
                        setEditUser(u);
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
                      onClick={() => handleDelete(u._id)}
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
        <UserFormDialog
          open={open}
          onClose={() => {
            setOpen(false);
            setEditUser(null);
          }}
          onSave={handleSave} // returns promise (resolves on success)
          user={editUser}
        />
      )}
    </div>
  );
}
