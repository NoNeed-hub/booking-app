import React, { useState, useEffect, useCallback } from "react";

function DataLoader({ loadData, children }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await loadData();
      setData(result);
    } catch (err) {
      setError(err?.message || "Failed to load data");
    } finally {
      setLoading(false);
    }
  }, [loadData]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (typeof children !== "function") return null;

  return children(data, loading, error, fetchData);
}

export default DataLoader;