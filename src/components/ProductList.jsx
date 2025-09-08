import React, { useEffect, useState } from "react";
import { getProducts, createProduct } from "../api";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    price: "",
    stock: "",
    category: "",
  });

  // ✅ Fetch products on mount
  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      console.error(err.message);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await createProduct(form);
      setForm({ name: "", price: "", stock: "", category: "" });
      loadProducts(); // reload after adding
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div className="p-4">
      <h2>📦 Products</h2>

      {/* Product Form */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Stock"
          value={form.stock}
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Category"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          required
        />
        <button type="submit">Add Product</button>
      </form>

      {/* Product List */}
      <ul>
        {products.map((p) => (
          <li key={p._id}>
            {p.name} - ₹{p.price} ({p.stock} in stock) [{p.category}]
          </li>
        ))}
      </ul>
    </div>
  );
}
