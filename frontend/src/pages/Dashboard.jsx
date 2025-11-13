import React, { useState, useEffect, useMemo } from "react";
import { getInventory, updateProductQty,  deleteProduct, addProduct } from "../api/inventoryApi";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Search, Plus, Trash2, TrendingUp } from "lucide-react";
import AlertsBanner from "../components/AlertsBanner";
import Toast from "../components/Toast";

export default function Dashboard({ user }) {
  const [inventory, setInventory] = useState([]);
  const [newItem, setNewItem] = useState({ name: "", quantity: "", minQty: "", price: "" });
  const [sortAsc, setSortAsc] = useState(true);
  const [search, setSearch] = useState("");
  const [hideBanner, setHideBanner] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "" });

  const shopId = user?.attributes?.email || user?.username;

  useEffect(() => {
    if (shopId) loadInventory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shopId]);

  async function loadInventory() {
    const data = await getInventory(shopId);
    setInventory(Array.isArray(data) ? data : []);
  }

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return (inventory || [])
      .filter((p) => (p.name ?? p.productName ?? "").toLowerCase().includes(q))
      .sort((a, b) =>
        sortAsc
          ? (a.name ?? a.productName ?? "").localeCompare(b.name ?? b.productName ?? "")
          : (b.name ?? b.productName ?? "").localeCompare(a.name ?? a.productName ?? "")
      );
  }, [inventory, search, sortAsc]);

  const lowStock = useMemo(
    () => filtered.filter((p) => (p.quantity ?? 0) <= (p.minQty ?? p.threshold ?? 0)),
    [filtered]
  );

  const handleSell = async (item) => {
    const updated = { ...item, quantity: (item.quantity ?? 0) - 1 };
    await updateProductQty(shopId, updated);
    await loadInventory();

    // if crossing the threshold, show toast
    const nowLow = (updated.quantity ?? 0) <= (updated.minQty ?? updated.threshold ?? 0);
    if (nowLow) {
      setToast({ show: true, message: `“${item.name ?? item.productName}” is now low on stock.` });
    }
  };

  const handleDelete = async (id) => {
    await deleteProduct(shopId, id);
    loadInventory();
  };

const handleAdd = async () => {
  // Basic validation
  if (!newItem.name || !newItem.quantity || !newItem.minQty || !newItem.price) {
    alert("Please fill all fields before adding a product.");
    return;
  }

  // Construct payload matching backend schema
  const product = {
    shopId: shopId, // from Cognito user
    productId: `p-${Date.now()}`, // temporary unique ID
    productName: newItem.name.trim(),
    quantity: parseInt(newItem.quantity, 10),
    threshold: parseInt(newItem.minQty, 10),
    price: parseFloat(newItem.price),
  };

  try {
    await addProduct(shopId, product);
    setNewItem({ name: "", quantity: "", minQty: "", price: "" });
    loadInventory();
  } catch (err) {
    console.error("Failed to add product:", err);
    alert("Error adding product. Check console for details.");
  }
};

  return (
    <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200">
      {/* Banner (shows only if there are low-stock items and user hasn't dismissed) */}
      {!hideBanner && lowStock.length > 0 && (
        <div className="mb-4">
          <AlertsBanner items={lowStock} onClose={() => setHideBanner(true)} />
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold text-gray-800">📦 Inventory Dashboard</h2>
        <div className="text-sm text-gray-600">
          <strong>Total Products:</strong> {filtered.length} •{" "}
          <strong className="text-red-500">Low Stock:</strong> {lowStock.length}
        </div>
      </div>

      {/* Search and Sort */}
      <div className="flex items-center gap-3 mb-5">
        <div className="relative w-full sm:w-1/3">
          <Search className="absolute top-2.5 left-2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <button
          onClick={() => setSortAsc(!sortAsc)}
          className="bg-indigo-600 text-white text-sm px-3 py-2 rounded-md flex items-center gap-2 hover:bg-indigo-500"
        >
          Sort {sortAsc ? "▲" : "▼"}
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="p-2 text-left">Name</th>
              <th className="p-2">Qty</th>
              <th className="p-2">Min Qty</th>
              <th className="p-2">Price</th>
              <th className="p-2 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => {
              const isLow = (item.quantity ?? 0) <= (item.minQty ?? item.threshold ?? 0);
              return (
                <tr
                  key={item.productId}
                  className={`border-b hover:bg-gray-50 ${isLow ? "bg-red-50" : ""}`}
                >
                  <td className="p-2 text-gray-800 font-medium">
                    {item.name ?? item.productName}
                  </td>
                  <td className="p-2 text-center">{item.quantity ?? "-"}</td>
                  <td className="p-2 text-center text-gray-600">{item.minQty ?? item.threshold ?? "-"}</td>
                  <td className="p-2 text-center">
                    {typeof item.price === "number" ? `${item.price}Rs` : "-"}
                  </td>
                  <td className="p-2 flex justify-center gap-2">
                    <button
                      onClick={() => handleSell(item)}
                      disabled={(item.quantity ?? 0) <= 0}
                      className="bg-green-500 hover:bg-green-600 disabled:opacity-50 text-white px-2 py-1 rounded-md text-xs"
                    >
                      Sell 1
                    </button>
                    <button
                      onClick={() => handleDelete(item.productId)}
                      className="bg-red-500 hover:bg-red-600 text-white p-1 rounded-md"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              );
            })}

            {/* Add new row */}
            <tr>
              <td className="p-2">
                <input
                  type="text"
                  placeholder="Product"
                  value={newItem.name}
                  onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                  className="w-full border border-gray-300 rounded-md px-2 py-1 text-sm"
                />
              </td>
              <td className="p-2">
                <input
                  type="number"
                  placeholder="Qty"
                  value={newItem.quantity}
                  onChange={(e) => setNewItem({ ...newItem, quantity: e.target.value })}
                  className="w-20 border border-gray-300 rounded-md px-2 py-1 text-sm"
                />
              </td>
              <td className="p-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={newItem.minQty}
                  onChange={(e) => setNewItem({ ...newItem, minQty: e.target.value })}
                  className="w-20 border border-gray-300 rounded-md px-2 py-1 text-sm"
                />
              </td>
              <td className="p-2">
                <input
                  type="number"
                  placeholder="Price"
                  value={newItem.price}
                  onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                  className="w-24 border border-gray-300 rounded-md px-2 py-1 text-sm"
                />
              </td>
              <td className="p-2 text-center">
                <button
                  onClick={handleAdd}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1 rounded-md flex items-center gap-1 text-sm mx-auto"
                >
                  <Plus size={14} /> Add
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Chart */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2 text-indigo-700">
          <TrendingUp size={18} /> Stock Overview
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={filtered}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={(d) => d.name ?? d.productName} />
            <YAxis />
            <Tooltip />
            <Bar dataKey="quantity" fill="#4338ca" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <Toast
        show={toast.show}
        message={toast.message}
        onHide={() => setToast({ show: false, message: "" })}
      />
    </div>
  );
}
