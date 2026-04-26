import { formatCurrency } from "../../utils/helpers";
import { getCategoryMeta } from "../../data/categories";

export default function DonutChart({ data }) {
  const entries = Object.entries(data).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const total   = entries.reduce((s, [, v]) => s + v, 0);

  if (!entries.length) {
    return (
      <div style={{ textAlign: "center", padding: 40, color: "var(--text3)", fontSize: 13 }}>
        No expense data
      </div>
    );
  }

  const cx = 80, cy = 80, r = 60, innerR = 38;
  const toRad = deg => (deg * Math.PI) / 180;
  let cumulativeAngle = -90;

  const slices = entries.map(([cat, val]) => {
    const meta         = getCategoryMeta(cat);
    const angle        = (val / total) * 360;
    const startAngle   = cumulativeAngle;
    cumulativeAngle   += angle;
    const endAngle     = cumulativeAngle;

    const x1  = cx + r      * Math.cos(toRad(startAngle));
    const y1  = cy + r      * Math.sin(toRad(startAngle));
    const x2  = cx + r      * Math.cos(toRad(endAngle));
    const y2  = cy + r      * Math.sin(toRad(endAngle));
    const xi1 = cx + innerR * Math.cos(toRad(startAngle));
    const yi1 = cy + innerR * Math.sin(toRad(startAngle));
    const xi2 = cx + innerR * Math.cos(toRad(endAngle));
    const yi2 = cy + innerR * Math.sin(toRad(endAngle));
    const large = angle > 180 ? 1 : 0;

    const path = `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} L ${xi2} ${yi2} A ${innerR} ${innerR} 0 ${large} 0 ${xi1} ${yi1} Z`;

    return { path, color: meta.color, cat, val, meta };
  });

  return (
    <div style={s.wrap}>
      <svg viewBox="0 0 160 160" width={160} height={160} style={{ flexShrink: 0 }}>
        {slices.map((sl, i) => (
          <path key={i} d={sl.path} fill={sl.color} opacity={0.85} />
        ))}
        <text x={cx} y={cy - 6}  textAnchor="middle" fill="var(--text2)" fontSize={10}>Total</text>
        <text x={cx} y={cy + 9}  textAnchor="middle" fill="var(--text)"  fontSize={13} fontWeight={700}>
          ₹{(total / 1000).toFixed(0)}K
        </text>
      </svg>

      <div style={s.legend}>
        {slices.map((sl, i) => (
          <div key={i} style={s.legendItem}>
            <span style={{ ...s.dot, background: sl.color }} />
            <span style={s.catName}>{sl.meta.icon} {sl.meta.label.split(" ")[0]}</span>
            <span style={s.catVal}>{formatCurrency(sl.val)}</span>
            <span style={s.catPct}>{((sl.val / total) * 100).toFixed(0)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const s = {
  wrap:       { display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" },
  legend:     { flex: 1, display: "flex", flexDirection: "column", gap: 8, minWidth: 160 },
  legendItem: { display: "flex", alignItems: "center", gap: 8, fontSize: 13 },
  dot:        { width: 8, height: 8, borderRadius: "50%", flexShrink: 0 },
  catName:    { flex: 1, color: "var(--text2)" },
  catVal:     { color: "var(--text)", fontFamily: "'DM Mono', monospace", fontSize: 12 },
  catPct:     { color: "var(--text3)", fontSize: 11, width: 30, textAlign: "right" },
};