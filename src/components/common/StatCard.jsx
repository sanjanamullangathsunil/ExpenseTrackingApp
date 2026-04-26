export default function StatCard({ icon, label, value, sub, color = "var(--green)", trend }) {
  return (
    <div style={{ ...s.card, borderColor: color + "22" }}>
      <div style={s.top}>
        <div style={{ ...s.iconBox, background: color + "18", color }}>{icon}</div>
        {trend !== undefined && (
          <span style={{ ...s.trend, color: trend >= 0 ? "var(--green)" : "var(--red)" }}>
            {trend >= 0 ? "↑" : "↓"} {Math.abs(trend)}%
          </span>
        )}
      </div>
      <div style={s.value}>{value}</div>
      <div style={s.label}>{label}</div>
      {sub && <div style={s.sub}>{sub}</div>}
    </div>
  );
}

const s = {
  card: {
    background: "var(--bg2)", border: "1px solid",
    borderRadius: "var(--radius-lg)", padding: "20px 22px",
    display: "flex", flexDirection: "column", gap: 6,
  },
  top:     { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 },
  iconBox: { width: 38, height: 38, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 },
  trend:   { fontSize: 12, fontWeight: 600 },
  value:   { fontSize: 26, fontWeight: 700, color: "var(--text)", fontFamily: "'DM Mono', monospace", letterSpacing: "-0.5px" },
  label:   { fontSize: 13, fontWeight: 500, color: "var(--text2)" },
  sub:     { fontSize: 12, color: "var(--text3)", marginTop: 2 },
};