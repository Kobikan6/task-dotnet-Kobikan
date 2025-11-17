import React, { useEffect, useState } from "react";
import { api } from "../api/api";

export default function Dashboard() {
  const [summary, setSummary] = useState({
    totalProducts: 0,
    totalCategories: 0,
    lowStock: 0,
    active: 0,
  });

  useEffect(() => {
    async function fetchData() {
      const [prodRes, catRes] = await Promise.all([
        api.get("/products"),
        api.get("/categories"),
      ]);

      const products = prodRes.data;
      const categories = catRes.data;

      const lowStock = products.filter((p) => p.stock < 5).length;
      const active = products.filter((p) => p.isActive).length;

      setSummary({
        totalProducts: products.length,
        totalCategories: categories.length,
        lowStock,
        active,
      });
    }
    fetchData();
  }, []);

  const Card = ({ title, value, color }) => {
    // Map color names to Tailwind classes
    const colorMap = {
      blue: "bg-blue-100 text-blue-800",
      green: "bg-green-100 text-green-800",
      yellow: "bg-yellow-100 text-yellow-800",
      pink: "bg-pink-100 text-pink-800",
    };

    return (
      <div
        className={`${colorMap[color]} p-6 rounded-xl shadow-md text-center flex flex-col justify-center`}
      >
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-3xl font-bold mt-2">{value}</p>
      </div>
    );
  };

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
        Dashboard
      </h1>

      {/* Responsive grid: 1 column on mobile, 2 on tablet, 4 on desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Total Products" value={summary.totalProducts} color="blue" />
        <Card title="Total Categories" value={summary.totalCategories} color="green" />
        <Card title="Low Stock" value={summary.lowStock} color="yellow" />
        <Card title="Active Products" value={summary.active} color="pink" />
      </div>
    </div>
  );
}
