export default function EmptyState({ icon = "📭", title, desc, action }) {
  return (
    <div style={s.wrap}>
      <div style={s.icon}>{icon}</div>
      <h3 style={s.title}>{title}</h3>
      {desc && <p style={s.desc}>{desc}</p>}
      {action && (
        <button style={s.btn} onClick={action.onClick}>{action.label}</button>
      )}
    </div>
  );
}

const s = {
  wrap: {
    display: "flex", flexDirection: "column", alignItems: "center",
    justifyContent: "center", padding: "60px 24px", gap: 10, textAlign: "center",
  },
  icon:  { fontSize: 44, marginBottom: 4 },
  title: { fontSize: 16, fontWeight: 600, color: "var(--text)" },
  desc:  { fontSize: 13, color: "var(--text2)", maxWidth: 280, lineHeight: 1.6 },
  btn: {
    background: "var(--green)", color: "#fff", border: "none",
    borderRadius: 9, padding: "9px 20px", fontSize: 14, fontWeight: 600, marginTop: 8,
  },
};