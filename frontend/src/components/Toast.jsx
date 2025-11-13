import React, { useEffect } from "react";

export default function Toast({ show, message, onHide, duration = 2500 }) {
  useEffect(() => {
    if (!show) return;
    const t = setTimeout(onHide, duration);
    return () => clearTimeout(t);
  }, [show, duration, onHide]);

  if (!show) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <div className="rounded-md bg-gray-900/90 text-white px-3 py-2 shadow-lg text-sm">
        {message}
      </div>
    </div>
  );
}
