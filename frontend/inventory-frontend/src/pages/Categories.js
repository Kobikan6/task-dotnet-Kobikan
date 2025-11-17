import React, { useEffect, useState } from "react";
import { api } from "../api/api";
import toast from "react-hot-toast";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);

  // Load categories from JSON / API
  const loadCategories = async () => {
    const res = await api.get("/categories"); // Assuming your JSON is served via API
    setCategories(res.data);
  };

  useEffect(() => {
    loadCategories();
  }, []);

  // Add or Update category
  const saveCategory = async (e) => {
    e.preventDefault();
    if (!name) return toast.error("Enter category name");

    if (editId) {
      // Update category
      await api.put(`/categories/${editId}`, { name });
      toast.success("Category updated!");
      setEditId(null);
    } else {
      // Add new category
      await api.post("/categories", { name });
      toast.success("Category added!");
    }

    setName("");
    loadCategories();
  };

  // Edit category
  const editCategory = (category) => {
    setName(category.name);
    setEditId(category.id);
  };

  // Delete category
  const deleteCategory = async (id) => {
    if (!window.confirm("Delete this category?")) return;
    await api.delete(`/categories/${id}`);
    toast.success("Deleted!");
    loadCategories();
  };

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-center">
        Categories
      </h1>

      <form
        onSubmit={saveCategory}
        className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6"
      >
        <input
          className="border p-2 rounded w-full sm:w-2/3 focus:outline-none focus:ring-2 focus:ring-green-500"
          placeholder="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 w-full sm:w-auto"
        >
          {editId ? "Update" : "Add"}
        </button>
      </form>

      <ul className="bg-white rounded-lg shadow-md divide-y">
        {categories.map((c) => (
          <li
            key={c.id}
            className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-3 sm:p-4 gap-2 sm:gap-0"
          >
            <span className="text-gray-800 text-lg">{c.name}</span>
            <div className="flex gap-2 mt-2 sm:mt-0">
              <button
                onClick={() => editCategory(c)}
                className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
              >
                Edit
              </button>
              <button
                onClick={() => deleteCategory(c.id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
