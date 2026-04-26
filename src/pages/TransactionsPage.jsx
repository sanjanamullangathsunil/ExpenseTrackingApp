import { useState } from "react";
import { useTransactions } from "../context/TransactionsContext";
import { useFilter } from "../hooks/useFilter";
import FilterBar from "../components/transactions/FilterBar";
import TransactionList from "../components/transactions/TransactionList";
import TransactionForm from "../components/transactions/TransactionForm";
import { formatMonth } from "../utils/helpers";

export default function TransactionsPage() {
  const { transactions, allMonths } = useTransactions();
  const [showForm,      setShowForm]      = useState(false);
  const [selectedMonth, setSelectedMonth] = useState("all");

  const baseTxs = selectedMonth === "all"
    ? transactions
    : transactions.filter(t => t.date.startsWith(selectedMonth));

  const { filtered, ...filterProps } = useFilter(baseTxs);

  return (
    <div style={s.page}>
      <div style={s.header}>
        <div>
          <h1 style={s.title}>Transactions</h1>
          <p style={s.sub}>{filtered.length} transaction{filtered.length !== 1 ? "s" : ""} found</p>
        </div>
        <div style={s.headerRight}>
          <select style={s.monthSelect} value={selectedMonth} onChange={e => setSelectedMonth(e.target.value)}>
            <option value="all">All Time</option>
            {allMonths.map(m => (
              <option key={m} value={m}>{formatMonth(m + "-01")}</option>
            ))}
          </select>
          <button style={s.addBtn} onClick={() => setShowForm(true)}>+ Add</button>
        </div>
      </div>

      <div style={s.filterWrap}>
        <FilterBar {...filterProps} />
      </div>

      <TransactionList transactions={filtered} onAdd={() => setShowForm(true)} />

      {showForm && <TransactionForm onClose={() => setShowForm(false)} />}
    </div>
  );
}

const s = {
  page:        { maxWidth: 900, margin: "0 auto", padding: "28px 24px", display: "flex", flexDirection: "column", gap: 16 },
  header:      { display: "flex", justifyContent: "space-between", alignItems: "flex-end" },
  title:       { fontSize: 22, fontWeight: 700, color: "var(--text)", margin: 0 },
  sub:         { fontSize: 13, color: "var(--text2)", marginTop: 4 },
  headerRight: { display: "flex", gap: 10, alignItems: "center" },
  monthSelect: { background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 9, padding: "8px 12px", fontSize: 13, color: "var(--text2)", outline: "none" },
  addBtn:      { background: "var(--green)", color: "#fff", border: "none", borderRadius: 9, padding: "9px 18px", fontSize: 14, fontWeight: 700 },
  filterWrap:  { background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: 14 },
};