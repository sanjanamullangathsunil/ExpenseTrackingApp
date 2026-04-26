import { useState } from "react";
import { useTransactions } from "../context/TransactionsContext";
import { formatCurrency, getCurrentMonth, formatMonth, getMonthSummary } from "../utils/helpers";
import BarChart from "../components/charts/BarChart";
import DonutChart from "../components/charts/DonutChart";
import CategoryBreakdown from "../components/dashboard/CategoryBreakdown";

export default function AnalyticsPage() {
  const { last6MonthsTrend, allMonths, getMonthTransactions, getMonthCategories } = useTransactions();
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth());

  const monthCats    = getMonthCategories(selectedMonth);
  const monthTxs     = getMonthTransactions(selectedMonth);
  const monthSummary = getMonthSummary(monthTxs);
  const topExpense   = Object.entries(monthCats).sort((a, b) => b[1] - a[1])[0];
  const savingsRate  = monthSummary.income > 0
    ? Math.round(((monthSummary.income - monthSummary.expense) / monthSummary.income) * 100)
    : 0;

  const insights = [
    { label: "Total Income",          value: formatCurrency(monthSummary.income),   color: "var(--green)",  icon: "↑" },
    { label: "Total Expenses",        value: formatCurrency(monthSummary.expense),  color: "var(--red)",    icon: "↓" },
    { label: "Net Balance",           value: formatCurrency(monthSummary.balance),  color: monthSummary.balance >= 0 ? "var(--green)" : "var(--red)", icon: "◈" },
    { label: "Savings Rate",          value: `${savingsRate}%`,                     color: "var(--blue)",   icon: "%" },
  ];

  return (
    <div style={s.page}>
      <div style={s.header}>
        <h1 style={s.title}>Analytics</h1>
        <select style={s.monthSelect} value={selectedMonth} onChange={e => setSelectedMonth(e.target.value)}>
          {allMonths.map(m => (
            <option key={m} value={m}>{formatMonth(m + "-01")}</option>
          ))}
        </select>
      </div>

      {/* Insight cards */}
      <div style={s.insightGrid}>
        {insights.map((ins, i) => (
          <div key={i} style={s.insightCard}>
            <span style={{ ...s.insightIcon, color: ins.color }}>{ins.icon}</span>
            <div style={{ ...s.insightVal, color: ins.color }}>{ins.value}</div>
            <div style={s.insightLabel}>{ins.label}</div>
          </div>
        ))}
      </div>

      {/* Bar chart */}
      <div style={s.section}>
        <h2 style={s.sectionTitle}>Income vs Expenses — Last 6 Months</h2>
        <BarChart data={last6MonthsTrend} />
      </div>

      {/* Donut + Breakdown */}
      <div style={s.twoCol}>
        <div style={s.section}>
          <h2 style={s.sectionTitle}>Expense Distribution</h2>
          <DonutChart data={monthCats} />
        </div>
        <div style={s.section}>
          <h2 style={s.sectionTitle}>Category Breakdown</h2>
          <CategoryBreakdown categories={monthCats} />
        </div>
      </div>
    </div>
  );
}

const s = {
  page:         { maxWidth: 1100, margin: "0 auto", padding: "28px 24px", display: "flex", flexDirection: "column", gap: 20 },
  header:       { display: "flex", justifyContent: "space-between", alignItems: "center" },
  title:        { fontSize: 22, fontWeight: 700, color: "var(--text)" },
  monthSelect:  { background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 9, padding: "8px 12px", fontSize: 13, color: "var(--text2)", outline: "none" },
  insightGrid:  { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 },
  insightCard:  { background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "18px 20px", display: "flex", flexDirection: "column", gap: 6 },
  insightIcon:  { fontSize: 18 },
  insightVal:   { fontSize: 20, fontWeight: 800, fontFamily: "'DM Mono', monospace" },
  insightLabel: { fontSize: 12, color: "var(--text2)", fontWeight: 500 },
  section:      { background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: 22, display: "flex", flexDirection: "column", gap: 16 },
  sectionTitle: { fontSize: 15, fontWeight: 700, color: "var(--text)", margin: 0 },
  twoCol:       { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 },
};