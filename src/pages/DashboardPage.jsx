import { useState } from "react";
import { useTransactions } from "../context/TransactionsContext";
import { useAuth } from "../context/AuthContext";
import { getCurrentMonth, formatMonth } from "../utils/helpers";
import MonthlySummary from "../components/dashboard/MonthlySummary";
import RecentTransactions from "../components/dashboard/RecentTransactions";
import CategoryBreakdown from "../components/dashboard/CategoryBreakdown";
import BarChart from "../components/charts/BarChart";
import TransactionForm from "../components/transactions/TransactionForm";

export default function DashboardPage({ setCurrentPage }) {
  const { user } = useAuth();
  const { getMonthlySummary, getMonthTransactions, getMonthCategories, last6MonthsTrend } = useTransactions();
  const [showForm, setShowForm] = useState(false);

  const month      = getCurrentMonth();
  const summary    = getMonthlySummary(month);
  const monthTxs   = getMonthTransactions(month);
  const categories = getMonthCategories(month);

  return (
    <div style={s.page}>
      <div style={s.header}>
        <div>
          <h1 style={s.greeting}>Good day, {user?.name?.split(" ")[0]} 👋</h1>
          <p style={s.subText}>{formatMonth(new Date().toISOString())} overview</p>
        </div>
        <button style={s.addBtn} onClick={() => setShowForm(true)}>+ Add Transaction</button>
      </div>

      <MonthlySummary summary={summary} trend={last6MonthsTrend} />

      <div style={s.twoCol}>
        <div style={s.chartCard}>
          <h3 style={s.sectionTitle}>6-Month Trend</h3>
          <BarChart data={last6MonthsTrend} />
        </div>
        <div style={s.chartCard}>
          <h3 style={s.sectionTitle}>Expense Breakdown</h3>
          <CategoryBreakdown categories={categories} />
        </div>
      </div>

      <RecentTransactions transactions={monthTxs} onViewAll={() => setCurrentPage("transactions")} />

      {showForm && <TransactionForm onClose={() => setShowForm(false)} />}
    </div>
  );
}

const s = {
  page:         { maxWidth: 1100, margin: "0 auto", padding: "28px 24px", display: "flex", flexDirection: "column", gap: 20 },
  header:       { display: "flex", justifyContent: "space-between", alignItems: "flex-end" },
  greeting:     { fontSize: 22, fontWeight: 700, color: "var(--text)", margin: 0 },
  subText:      { fontSize: 14, color: "var(--text2)", marginTop: 4 },
  addBtn:       { background: "var(--green)", color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", fontSize: 14, fontWeight: 700 },
  twoCol:       { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 },
  chartCard:    { background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: 20, display: "flex", flexDirection: "column", gap: 14 },
  sectionTitle: { fontSize: 15, fontWeight: 700, color: "var(--text)", margin: 0 },
};