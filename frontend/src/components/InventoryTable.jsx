export default function InventoryTable({ products, onSell, onDelete }) {
  if (!products.length) {
    return <p className="text-gray-500">No products available.</p>;
  }

  return (
    <table className="min-w-full border border-gray-200 shadow-sm mt-4">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-2">Product</th>
          <th className="p-2">Qty</th>
          <th className="p-2">Threshold</th>
          <th className="p-2">Action</th>
        </tr>
      </thead>
      <tbody>
        {products.map((p) => (
          <tr
            key={p.productId}
            className={p.quantity < p.threshold ? "bg-red-50 text-red-600" : ""}
          >
            <td className="p-2">{p.productName}</td>
            <td className="p-2 text-center">{p.quantity}</td>
            <td className="p-2 text-center">{p.threshold}</td>
            <td className="p-2">
              <button
                className="bg-blue-500 text-white px-2 py-1 rounded mr-2"
                onClick={() => onSell(p)}
              >
                Sell 1
              </button>
              <button
                className="bg-gray-300 text-gray-800 px-2 py-1 rounded"
                onClick={() => onDelete(p)}
              >
                ❌
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
