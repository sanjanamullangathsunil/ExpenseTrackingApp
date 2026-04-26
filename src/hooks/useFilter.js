import { useState, useMemo } from "react";

export function useFilter(transactions) {
  const [search,          setSearch]          = useState("");
  const [typeFilter,      setTypeFilter]      = useState("all");
  const [categoryFilter,  setCategoryFilter]  = useState("all");
  const [sortBy,          setSortBy]          = useState("date_desc");

  const filtered = useMemo(() => {
    let result = [...transactions];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(t =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    }

    if (typeFilter !== "all")     result = result.filter(t => t.type     === typeFilter);
    if (categoryFilter !== "all") result = result.filter(t => t.category === categoryFilter);

    result.sort((a, b) => {
      switch (sortBy) {
        case "date_desc": return new Date(b.date) - new Date(a.date);
        case "date_asc":  return new Date(a.date) - new Date(b.date);
        case "amt_desc":  return b.amount - a.amount;
        case "amt_asc":   return a.amount - b.amount;
        default:          return 0;
      }
    });

    return result;
  }, [transactions, search, typeFilter, categoryFilter, sortBy]);

  return {
    filtered,
    search,          setSearch,
    typeFilter,      setTypeFilter,
    categoryFilter,  setCategoryFilter,
    sortBy,          setSortBy,
  };
}