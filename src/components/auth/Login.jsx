import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

export default function Login({ setCurrentPage }) {
  const { login } = useAuth();
  const [form,    setForm]    = useState({ email: "", password: "" });
  const [error,   setError]   = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setError(""); setLoading(true);
    setTimeout(() => {
      const r = login(form.email, form.password);
      if (!r.success) setError(r.message);
      setLoading(false);
    }, 500);
  };

  return (
    <div style={s.page}>
      <div style={s.card}>
        <div style={s.brand}>
          <span style={{ fontSize: 24, color: "var(--green)" }}>◎</span>
          <span style={{ fontSize: 20, fontWeight: 700, color: "var(--text)" }}>SpendWise</span>
        </div>
        <h1 style={s.title}>Welcome back</h1>
        <p  style={s.sub}>Track your finances with clarity</p>

        {error && <div style={s.errorBox}>{error}</div>}

        {[
          { key: "email",    label: "Email",    type: "email",    ph: "you@example.com"  },
          { key: "password", label: "Password", type: "password", ph: "Min 6 characters" },
        ].map(({ key, label, type, ph }) => (
          <div key={key} style={s.field}>
            <label style={s.label}>{label}</label>
            <input
              style={s.input} type={type} placeholder={ph}
              value={form[key]}
              onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
              onKeyDown={e => e.key === "Enter" && handleSubmit()}
            />
          </div>
        ))}

        <button
          style={{ ...s.btn, opacity: loading ? 0.7 : 1 }}
          onClick={handleSubmit} disabled={loading}
        >
          {loading ? "Signing in..." : "Sign In →"}
        </button>

        <p style={s.switch}>
          No account?{" "}
          <button style={s.switchLink} onClick={() => setCurrentPage("register")}>
            Create one →
          </button>
        </p>
      </div>
    </div>
  );
}

const s = {
  page:      { minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg)", padding: 24 },
  card:      { background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: 36, width: "100%", maxWidth: 400 },
  brand:     { display: "flex", alignItems: "center", gap: 10, marginBottom: 24 },
  title:     { fontSize: 22, fontWeight: 700, color: "var(--text)", margin: "0 0 6px" },
  sub:       { fontSize: 14, color: "var(--text2)", marginBottom: 24 },
  errorBox:  { background: "var(--red-bg)", border: "1px solid var(--red)", borderRadius: 8, padding: "10px 14px", color: "var(--red)", fontSize: 13, marginBottom: 16 },
  field:     { marginBottom: 16 },
  label:     { display: "block", fontSize: 12, fontWeight: 600, color: "var(--text2)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 },
  input:     { width: "100%", background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 9, padding: "10px 13px", fontSize: 14, color: "var(--text)", outline: "none", boxSizing: "border-box" },
  btn:       { width: "100%", background: "var(--green)", color: "#fff", border: "none", borderRadius: 9, padding: 13, fontSize: 15, fontWeight: 700, marginTop: 4 },
  demo:      { background: "var(--bg3)", borderRadius: 9, padding: "12px 14px", marginTop: 18, position: "relative" },
  demoTitle: { fontSize: 11, fontWeight: 600, color: "var(--text3)", textTransform: "uppercase", marginBottom: 4 },
  demoText:  { fontSize: 13, color: "var(--text2)", margin: "2px 0" },
  demoFill:  { position: "absolute", top: 12, right: 12, background: "var(--green-bg)", border: "none", borderRadius: 6, padding: "4px 10px", fontSize: 12, fontWeight: 600, color: "var(--green)" },
  switch:    { textAlign: "center", fontSize: 14, color: "var(--text2)", marginTop: 18 },
  switchLink:{ background: "none", border: "none", color: "var(--green)", fontWeight: 600, fontSize: 14 },
};