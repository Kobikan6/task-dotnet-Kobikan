import React, { useEffect, useState } from "react";
import { api } from "../api/api";
import toast from "react-hot-toast";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [form, setForm] = useState({
    name: "",
    code: "",
    category: "",
    price: "",
    stock: "",
    isActive: true,
  });

  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    id: "",
    name: "",
    code: "",
    category: "",
    price: "",
    stock: "",
    isActive: true,
  });

  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("");

  const loadProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data);
    } catch (err) {
      toast.error("Failed to load products!");
    }
  };

  const loadCategories = async () => {
    try {
      const res = await api.get("/categories");
      setCategories(res.data);
    } catch (err) {
      toast.error("Failed to load categories!");
    }
  };

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.code || !form.category)
      return toast.error("Please fill all required fields");

    await api.post("/products", {
      ...form,
      price: parseFloat(form.price),
      stock: parseInt(form.stock),
    });

    toast.success("Product added!");
    setForm({
      name: "",
      code: "",
      category: "",
      price: "",
      stock: "",
      isActive: true,
    });
    loadProducts();
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure to delete?")) return;
    await api.delete(`/products/${id}`);
    toast.success("Deleted!");
    loadProducts();
  };

  const startEdit = (product) => {
    setEditForm(product);
    setEditing(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    await api.put(`/products/${editForm.id}`, {
      ...editForm,
      price: parseFloat(editForm.price),
      stock: parseInt(editForm.stock),
    });

    toast.success("Product Updated!");
    setEditing(false);
    loadProducts();
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      !filterCategory || p.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <h1 className="text-2xl sm:text-3xl font-bold mb-4 text-center">
        Products
      </h1>

      {/* SEARCH & FILTER */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by name..."
          className="border p-2 rounded w-full sm:w-1/2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="border p-2 rounded w-full sm:w-1/4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* ADD PRODUCT FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 sm:p-6 rounded-lg shadow-md mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        <input
          className="border p-2 rounded w-full"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="border p-2 rounded w-full"
          placeholder="Code"
          value={form.code}
          onChange={(e) => setForm({ ...form, code: e.target.value })}
        />
        <select
          className="border p-2 rounded w-full"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          <option value="">Select Category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
        <input
          className="border p-2 rounded w-full"
          placeholder="Price"
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <input
          className="border p-2 rounded w-full"
          placeholder="Stock"
          type="number"
          value={form.stock}
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
        />

        <button
          type="submit"
          className="col-span-1 sm:col-span-2 lg:col-span-3 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Add Product
        </button>
      </form>

      {/* PRODUCTS TABLE / CARD VIEW */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProducts.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-lg shadow-md p-4 flex flex-col justify-between"
          >
            <div>
              <h2 className="font-bold text-lg">{p.name}</h2>
              <p className="text-gray-600">Code: {p.code}</p>
              <p className="text-gray-600">Category: {p.category}</p>
              <p className="text-gray-600">Price: Rs. {p.price}</p>
              <p className="text-gray-600">Stock: {p.stock}</p>
              <p
                className={`font-semibold ${
                  p.isActive ? "text-green-600" : "text-red-600"
                }`}
              >
                {p.isActive ? "Active" : "Inactive"}
              </p>
            </div>
            <div className="flex gap-2 mt-2 flex-wrap">
              <button
                onClick={() => startEdit(p)}
                className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
              >
                Edit
              </button>
              <button
                onClick={() => deleteProduct(p.id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* EDIT MODAL */}
      {editing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg">
            <h2 className="text-xl font-bold mb-4">Edit Product</h2>

            <form onSubmit={handleUpdate} className="space-y-4">
              <input
                className="border p-2 w-full rounded"
                placeholder="Name"
                value={editForm.name}
                onChange={(e) =>
                  setEditForm({ ...editForm, name: e.target.value })
                }
              />
              <input
                className="border p-2 w-full rounded"
                placeholder="Code"
                value={editForm.code}
                onChange={(e) =>
                  setEditForm({ ...editForm, code: e.target.value })
                }
              />
              <select
                className="border p-2 w-full rounded"
                value={editForm.category}
                onChange={(e) =>
                  setEditForm({ ...editForm, category: e.target.value })
                }
              >
                <option value="">Select Category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
              <input
                className="border p-2 w-full rounded"
                placeholder="Price"
                type="number"
                value={editForm.price}
                onChange={(e) =>
                  setEditForm({ ...editForm, price: e.target.value })
                }
              />
              <input
                className="border p-2 w-full rounded"
                placeholder="Stock"
                type="number"
                value={editForm.stock}
                onChange={(e) =>
                  setEditForm({ ...editForm, stock: e.target.value })
                }
              />
              <select
                className="border p-2 w-full rounded"
                value={editForm.isActive}
                onChange={(e) =>
                  setEditForm({
                    ...editForm,
                    isActive: e.target.value === "true",
                  })
                }
              >
                <option value="true">Active</option>
                <option value="false">Inactive</option>
              </select>

              <div className="flex justify-between">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  Update
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
