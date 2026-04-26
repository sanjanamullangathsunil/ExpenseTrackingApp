import { formatCurrency } from "../../utils/helpers";

export default function BarChart({ data }) {
  const maxVal = Math.max(...data.map(d => Math.max(d.income, d.expense)), 1);

  return (
    <div style={s.wrap}>
      <div style={s.legend}>
        <span style={s.legendItem}><span style={{ ...s.dot, background: "var(--green)" }} />Income</span>
        <span style={s.legendItem}><span style={{ ...s.dot, background: "var(--red)"   }} />Expense</span>
      </div>
      <div style={s.chart}>
        {data.map((d, i) => (
          <div key={i} style={s.group}>
            <div style={s.bars}>
              <div
                title={`Income: ${formatCurrency(d.income)}`}
                style={{ ...s.bar, height: `${(d.income / maxVal) * 100}%`, background: "var(--green)", opacity: 0.85 }}
              />
              <div
                title={`Expense: ${formatCurrency(d.expense)}`}
                style={{ ...s.bar, height: `${(d.expense / maxVal) * 100}%`, background: "var(--red)", opacity: 0.85 }}
              />
            </div>
            <span style={s.monthLabel}>{d.month}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const s = {
  wrap:       { width: "100%", display: "flex", flexDirection: "column", gap: 10 },
  legend:     { display: "flex", gap: 16, justifyContent: "flex-end" },
  legendItem: { display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: "var(--text2)" },
  dot:        { width: 8, height: 8, borderRadius: "50%", display: "inline-block" },
  chart:      { display: "flex", gap: 8, height: 160, alignItems: "flex-end" },
  group:      { flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 },
  bars:       { width: "100%", display: "flex", gap: 3, alignItems: "flex-end", height: 140 },
  bar:        { flex: 1, borderRadius: "4px 4px 0 0", minHeight: 2, transition: "height 0.4s ease" },
  monthLabel: { fontSize: 11, color: "var(--text3)" },
};