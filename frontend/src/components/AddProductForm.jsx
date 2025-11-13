import { useState } from "react";

export default function AddProductForm({ onAdd }) {
  const [form, setForm] = useState({
    productId: "",
    productName: "",
    quantity: "",
    threshold: "",
    price: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const required = ["productId", "productName", "quantity", "threshold", "price"];
    for (let field of required) {
      if (!form[field]) return alert(`Missing ${field}`);
    }
    onAdd({
      ...form,
      quantity: Number(form.quantity),
      threshold: Number(form.threshold),
      price: Number(form.price)
    });
    setForm({ productId: "", productName: "", quantity: "", threshold: "", price: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-2 mt-4">
      <input
        className="border p-1 rounded"
        name="productId"
        placeholder="ID"
        value={form.productId}
        onChange={handleChange}
      />
      <input
        className="border p-1 rounded"
        name="productName"
        placeholder="Name"
        value={form.productName}
        onChange={handleChange}
      />
      <input
        className="border p-1 rounded"
        name="quantity"
        type="number"
        placeholder="Qty"
        value={form.quantity}
        onChange={handleChange}
      />
      <input
        className="border p-1 rounded"
        name="threshold"
        type="number"
        placeholder="Min Qty"
        value={form.threshold}
        onChange={handleChange}
      />
      <input
        className="border p-1 rounded"
        name="price"
        type="number"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
      />
      <button className="bg-green-600 text-white px-3 rounded" type="submit">
        ➕ Add
      </button>
    </form>
  );
}
