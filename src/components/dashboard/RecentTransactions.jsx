import { getCategoryMeta } from "../../data/categories";
import { formatCurrency, formatDate } from "../../utils/helpers";

export default function RecentTransactions({ transactions, onViewAll }) {
  const recent = transactions.slice(0, 5);

  return (
    <div style={s.wrap}>
      <div style={s.header}>
        <h3 style={s.title}>Recent Transactions</h3>
        <button style={s.viewAll} onClick={onViewAll}>View All →</button>
      </div>

      {recent.length === 0 ? (
        <p style={{ color: "var(--text3)", fontSize: 13, padding: "20px 0" }}>
          No transactions this month.
        </p>
      ) : (
        <div style={s.list}>
          {recent.map(tx => {
            const meta = getCategoryMeta(tx.category);
            return (
              <div key={tx.id} style={s.item}>
                <div style={{ ...s.icon, background: meta.color + "18" }}>{meta.icon}</div>
                <div style={s.info}>
                  <span style={s.desc}>{tx.description}</span>
                  <span style={s.date}>{formatDate(tx.date)}</span>
                </div>
                <span style={{ ...s.amount, color: tx.type === "income" ? "var(--green)" : "var(--red)" }}>
                  {tx.type === "income" ? "+" : "-"}{formatCurrency(tx.amount)}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const s = {
  wrap:    { background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: 20 },
  header:  { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  title:   { fontSize: 15, fontWeight: 700, color: "var(--text)" },
  viewAll: { background: "none", border: "none", color: "var(--green)", fontSize: 13, fontWeight: 600 },
  list:    { display: "flex", flexDirection: "column", gap: 10 },
  item:    { display: "flex", alignItems: "center", gap: 12 },
  icon:    { width: 36, height: 36, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 },
  info:    { flex: 1, display: "flex", flexDirection: "column", gap: 2, minWidth: 0 },
  desc:    { fontSize: 14, fontWeight: 500, color: "var(--text)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  date:    { fontSize: 12, color: "var(--text3)" },
  amount:  { fontSize: 14, fontWeight: 700, fontFamily: "'DM Mono', monospace", whiteSpace: "nowrap" },
};