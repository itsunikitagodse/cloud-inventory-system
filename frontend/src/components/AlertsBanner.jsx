import React from "react";
import { TriangleAlert, X } from "lucide-react";

export default function LowStockBanner({ items = [], onClose }) {
  if (!items.length) return null;

  return (
    <div className="relative rounded-md border border-yellow-300 bg-yellow-50 p-3 text-yellow-900">
      <div className="flex items-start gap-3">
        <TriangleAlert className="mt-0.5 shrink-0" size={18} />
        <div className="flex-1">
          <p className="font-semibold">Low stock alert</p>
          <p className="text-sm mt-0.5">
            {items.length} item{items.length > 1 ? "s" : ""} at or below minimum:
            {" "}
            <span className="font-medium">
              {items.map((p) => p.name ?? p.productName).join(", ")}
            </span>
          </p>
        </div>
        {onClose && (
          <button
            aria-label="Dismiss"
            onClick={onClose}
            className="rounded p-1 hover:bg-yellow-100"
          >
            <X size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
