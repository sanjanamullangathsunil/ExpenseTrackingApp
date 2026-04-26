import { getCategoryMeta } from "../../data/categories";
import { formatCurrency } from "../../utils/helpers";

export default function CategoryBreakdown({ categories }) {
  const entries = Object.entries(categories).sort((a, b) => b[1] - a[1]);
  const total   = entries.reduce((s, [, v]) => s + v, 0);

  if (!entries.length) {
    return (
      <p style={{ color: "var(--text3)", fontSize: 13, padding: "20px 0" }}>
        No expense data for this period.
      </p>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {entries.map(([cat, val]) => {
        const meta = getCategoryMeta(cat);
        const pct  = total > 0 ? (val / total) * 100 : 0;
        return (
          <div key={cat}>
            <div style={s.row}>
              <div style={s.left}>
                <span style={{ ...s.icon, background: meta.color + "18" }}>{meta.icon}</span>
                <span style={s.catLabel}>{meta.label}</span>
              </div>
              <div style={s.right}>
                <span style={s.val}>{formatCurrency(val)}</span>
                <span style={s.pct}>{pct.toFixed(0)}%</span>
              </div>
            </div>
            <div style={s.barWrap}>
              <div style={{ ...s.bar, width: `${pct}%`, background: meta.color }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

const s = {
  row:      { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5 },
  left:     { display: "flex", alignItems: "center", gap: 8 },
  right:    { display: "flex", gap: 12, alignItems: "center" },
  icon:     { width: 28, height: 28, borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 },
  catLabel: { fontSize: 13, fontWeight: 500, color: "var(--text)" },
  val:      { fontSize: 13, fontWeight: 600, color: "var(--text)", fontFamily: "'DM Mono', monospace" },
  pct:      { fontSize: 11, color: "var(--text3)", width: 28, textAlign: "right" },
  barWrap:  { background: "var(--bg3)", borderRadius: 4, height: 5, overflow: "hidden" },
  bar:      { height: "100%", borderRadius: 4, transition: "width 0.5s ease" },
};