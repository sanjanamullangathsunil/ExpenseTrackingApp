import { formatCurrency } from "../../utils/helpers";
import SparkLine from "../charts/SparkLine";

export default function MonthlySummary({ summary, trend }) {
  const { income, expense, balance } = summary;
  const savingsRate = income > 0 ? Math.round(((income - expense) / income) * 100) : 0;

  const incomeData  = trend.map(t => t.income);
  const expenseData = trend.map(t => t.expense);

  const cards = [
    { label: "Income",       value: formatCurrency(income),   color: "var(--green)", sub: "This month",      spark: incomeData,  sparkColor: "var(--green)" },
    { label: "Expenses",     value: formatCurrency(expense),  color: "var(--red)",   sub: "This month",      spark: expenseData, sparkColor: "var(--red)"   },
    { label: "Balance",      value: formatCurrency(balance),  color: balance >= 0 ? "var(--green)" : "var(--red)", sub: "Net savings", spark: null },
    { label: "Savings Rate", value: `${savingsRate}%`, raw: true, color: "var(--blue)", sub: "Of income saved", spark: null },
  ];

  return (
    <div style={s.grid}>
      {cards.map((card, i) => (
        <div key={i} style={{ ...s.card, borderColor: card.color + "25" }}>
          <div style={s.cardTop}>
            <span style={s.cardLabel}>{card.label}</span>
            {card.spark && <SparkLine data={card.spark} color={card.sparkColor} height={32} />}
          </div>
          <div style={{ ...s.cardValue, color: card.color }}>{card.value}</div>
          <div style={s.cardSub}>{card.sub}</div>
        </div>
      ))}
    </div>
  );
}

const s = {
  grid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 },
  card: {
    background: "var(--bg2)", border: "1px solid",
    borderRadius: "var(--radius-lg)", padding: "18px 20px",
    display: "flex", flexDirection: "column", gap: 4,
  },
  cardTop:   { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 },
  cardLabel: { fontSize: 12, fontWeight: 600, color: "var(--text2)", textTransform: "uppercase", letterSpacing: "0.05em" },
  cardValue: { fontSize: 24, fontWeight: 800, fontFamily: "'DM Mono', monospace", letterSpacing: "-0.5px" },
  cardSub:   { fontSize: 12, color: "var(--text3)" },
};