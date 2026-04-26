import { useEffect } from "react";

export default function Modal({ title, onClose, children, width = 480 }) {
  useEffect(() => {
    const fn = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", fn);
    return () => document.removeEventListener("keydown", fn);
  }, [onClose]);

  return (
    <div style={s.overlay} onClick={onClose}>
      <div style={{ ...s.modal, maxWidth: width }} onClick={e => e.stopPropagation()}>
        <div style={s.header}>
          <h2 style={s.title}>{title}</h2>
          <button style={s.closeBtn} onClick={onClose}>✕</button>
        </div>
        <div style={s.body}>{children}</div>
      </div>
    </div>
  );
}

const s = {
  overlay: {
    position: "fixed", inset: 0,
    background: "rgba(0,0,0,0.65)", backdropFilter: "blur(4px)",
    zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", padding: 16,
  },
  modal: {
    background: "var(--bg2)", border: "1px solid var(--border)",
    borderRadius: "var(--radius-lg)", width: "100%",
    boxShadow: "var(--shadow)", animation: "fadeIn 0.2s ease",
  },
  header: {
    padding: "18px 22px 16px", borderBottom: "1px solid var(--border)",
    display: "flex", justifyContent: "space-between", alignItems: "center",
  },
  title:    { fontSize: 16, fontWeight: 700, color: "var(--text)" },
  closeBtn: {
    background: "var(--bg3)", border: "none",
    width: 28, height: 28, borderRadius: 7, fontSize: 12, color: "var(--text2)",
  },
  body: { padding: 22 },
};