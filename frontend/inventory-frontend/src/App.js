import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Categories from "./pages/Categories";
import { Toaster } from "react-hot-toast";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Router>
      <div className="flex flex-col md:flex-row min-h-screen">
        {/* MOBILE SIDEBAR TOGGLE */}
        <div className="md:hidden flex justify-between items-center bg-gray-900 text-white p-4">
          <h2 className="text-xl font-bold text-red-400">Inventory Management</h2>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={sidebarOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>

        {/* SIDEBAR */}
        <aside
          className={`bg-gray-900 text-white p-6 w-64 md:block ${
            sidebarOpen ? "block" : "hidden"
          } md:block`}
        >
          <h2 className="text-2xl font-bold mb-6 text-red-400 hidden md:block">
            Inventory Management
          </h2>
          <nav className="space-y-4">
            <Link
              to="/"
              className="block hover:text-blue-400"
              onClick={() => setSidebarOpen(false)}
            >
              Dashboard
            </Link>
            <Link
              to="/products"
              className="block hover:text-blue-400"
              onClick={() => setSidebarOpen(false)}
            >
              Products
            </Link>
            <Link
              to="/categories"
              className="block hover:text-blue-400"
              onClick={() => setSidebarOpen(false)}
            >
              Categories
            </Link>
          </nav>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 bg-gray-100 p-4 md:p-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/products" element={<Products />} />
            <Route path="/categories" element={<Categories />} />
          </Routes>
        </main>
      </div>

      <Toaster position="top-center" />
    </Router>
  );
}
