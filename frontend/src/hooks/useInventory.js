import { useState, useEffect, useCallback } from "react";
import { getInventory, addProduct, updateProductQty, deleteProduct } from "../api/inventoryApi";

export function useInventory(shopId) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getInventory(shopId);
      setItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [shopId]);

  const addItem = async (item) => {
    try {
      await addProduct(item);
      fetchItems();
    } catch (err) {
      setError(err.message);
    }
  };

  const updateQty = async (id, qty) => {
    try {
      await updateProductQty(shopId, id, qty);
      fetchItems();
    } catch (err) {
      setError(err.message);
    }
  };

  const removeItem = async (id) => {
    try {
      await deleteProduct(shopId, id);
      fetchItems();
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  return { items, loading, error, addItem, updateQty, removeItem };
}
