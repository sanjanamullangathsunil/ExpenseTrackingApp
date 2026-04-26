import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from "../../data/categories";

export default function FilterBar({
  search, setSearch,
  typeFilter, setTypeFilter,
  categoryFilter, setCategoryFilter,
  sortBy, setSortBy,
}) {
  const allCats = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];

  return (
    <div style={s.bar}>
      <div style={s.searchBox}>
        <span style={{ color: "var(--text3)", fontSize: 14 }}>🔍</span>
        <input
          style={s.searchInput}
          placeholder="Search transactions..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        {search && (
          <button style={s.clearBtn} onClick={() => setSearch("")}>✕</button>
        )}
      </div>

      <select style={s.select} value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
        <option value="all">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <select style={s.select} value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
        <option value="all">All Categories</option>
        {allCats.map(c => (
          <option key={c.id} value={c.id}>{c.icon} {c.label}</option>
        ))}
      </select>

      <select style={s.select} value={sortBy} onChange={e => setSortBy(e.target.value)}>
        <option value="date_desc">Newest First</option>
        <option value="date_asc">Oldest First</option>
        <option value="amt_desc">Highest Amount</option>
        <option value="amt_asc">Lowest Amount</option>
      </select>
    </div>
  );
}

const s = {
  bar: { display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" },
  searchBox: {
    flex: "1 1 200px", display: "flex", alignItems: "center", gap: 8,
    background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 9, padding: "0 12px",
  },
  searchInput: {
    flex: 1, background: "none", border: "none", outline: "none",
    padding: "9px 0", fontSize: 14, color: "var(--text)",
  },
  clearBtn: { background: "none", border: "none", color: "var(--text3)", fontSize: 12 },
  select: {
    background: "var(--bg2)", border: "1px solid var(--border)",
    borderRadius: 9, padding: "9px 12px",
    fontSize: 13, color: "var(--text2)", outline: "none",
  },
};