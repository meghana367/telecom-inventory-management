// src/services/api.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
  // you can add timeout here if you want
});

// Attach token for every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  config.headers = config.headers || {};
  config.headers["Content-Type"] = "application/json";
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Helpers to handle different backend shapes
function unwrapListResponse(res) {
  if (!res) return [];
  // axios returns res.data
  const d = res.data;
  if (Array.isArray(d)) return d;
  // some backends return { data: [...] } or { users: [...] }
  if (Array.isArray(d?.data)) return d.data;
  if (Array.isArray(d?.users)) return d.users;
  return d || [];
}
function unwrapOneResponse(res) {
  if (!res) return null;
  const d = res.data;
  // common shapes: { _id:..., ... } or { data: {...} } or { user: {...} }
  if (d && (d._id || d.id || d.username)) return d;
  if (d?.data) return d.data;
  if (d?.user) return d.user;
  return d;
}

// ========== USERS ==========
export async function getUsers() {
  const res = await API.get("/users");
  return unwrapListResponse(res);
}

export async function createUser(userData) {
  const res = await API.post("/users", userData);
  return unwrapOneResponse(res);
}

export async function updateUser(id, userData) {
  const res = await API.put(`/users/${id}`, userData);
  return unwrapOneResponse(res);
}

export async function deleteUser(id) {
  const res = await API.delete(`/users/${id}`);
  return res.data;
}

// ========== SUPPLIERS ==========
export async function getSuppliers() {
  const res = await API.get("/suppliers");
  return unwrapListResponse(res);
}
export async function createSupplier(data) {
  const res = await API.post("/suppliers", data);
  return unwrapOneResponse(res);
}
export async function updateSupplier(id, data) {
  const res = await API.put(`/suppliers/${id}`, data);
  return unwrapOneResponse(res);
}
export async function deleteSupplier(id) {
  const res = await API.delete(`/suppliers/${id}`);
  return res.data;
}

// ========== PRODUCTS ==========
export async function getProducts() {
  const res = await API.get("/products");
  return unwrapListResponse(res);
}
export async function createProduct(data) {
  const res = await API.post("/products", data);
  return unwrapOneResponse(res);
}
export async function updateProduct(id, data) {
  const res = await API.put(`/products/${id}`, data);
  return unwrapOneResponse(res);
}
export async function deleteProduct(id) {
  const res = await API.delete(`/products/${id}`);
  return res.data;
}

// default export for code that expects a default object
const api = {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
  getSuppliers,
  createSupplier,
  updateSupplier,
  deleteSupplier,
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
};

export default api;
