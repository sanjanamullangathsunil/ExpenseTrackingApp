import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

export default function Register({ setCurrentPage }) {
  const { register } = useAuth();
  const [form,    setForm]    = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors,  setErrors]  = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim())                         e.name     = "Name is required";
    if (!/\S+@\S+\.\S+/.test(form.email))          e.email    = "Valid email required";
    if (form.password.length < 6)                  e.password = "Min 6 characters";
    if (form.password !== form.confirm)            e.confirm  = "Passwords don't match";
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => { register(form.name, form.email, form.password); setLoading(false); }, 500);
  };

  return (
    <div style={s.page}>
      <div style={s.card}>
        <div style={s.brand}>
          <span style={{ fontSize: 24, color: "var(--green)" }}>◎</span>
          <span style={{ fontSize: 20, fontWeight: 700, color: "var(--text)" }}>SpendWise</span>
        </div>
        <h1 style={s.title}>Create account</h1>
        <p  style={s.sub}>Start tracking your finances today</p>

        {[
          { key: "name",     label: "Full Name",         type: "text",     ph: "John Doe"         },
          { key: "email",    label: "Email",              type: "email",    ph: "you@example.com"  },
          { key: "password", label: "Password",           type: "password", ph: "Min 6 characters" },
          { key: "confirm",  label: "Confirm Password",   type: "password", ph: "Repeat password"  },
        ].map(({ key, label, type, ph }) => (
          <div key={key} style={{ marginBottom: 14 }}>
            <label style={s.label}>{label}</label>
            <input
              style={{ ...s.input, borderColor: errors[key] ? "var(--red)" : "var(--border)" }}
              type={type} placeholder={ph} value={form[key]}
              onChange={e => {
                setForm(f => ({ ...f, [key]: e.target.value }));
                setErrors(er => ({ ...er, [key]: "" }));
              }}
            />
            {errors[key] && <p style={{ color: "var(--red)", fontSize: 12, marginTop: 3 }}>{errors[key]}</p>}
          </div>
        ))}

        <button
          style={{ ...s.btn, opacity: loading ? 0.7 : 1 }}
          onClick={handleSubmit} disabled={loading}
        >
          {loading ? "Creating..." : "Create Account →"}
        </button>

        <p style={{ textAlign: "center", fontSize: 14, color: "var(--text2)", marginTop: 18 }}>
          Have an account?{" "}
          <button style={{ background: "none", border: "none", color: "var(--green)", fontWeight: 600, fontSize: 14 }}
            onClick={() => setCurrentPage("login")}>
            Sign in →
          </button>
        </p>
      </div>
    </div>
  );
}

const s = {
  page:  { minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg)", padding: 24 },
  card:  { background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: 36, width: "100%", maxWidth: 400 },
  brand: { display: "flex", alignItems: "center", gap: 10, marginBottom: 20 },
  title: { fontSize: 22, fontWeight: 700, color: "var(--text)", margin: "0 0 6px" },
  sub:   { fontSize: 14, color: "var(--text2)", marginBottom: 22 },
  label: { display: "block", fontSize: 12, fontWeight: 600, color: "var(--text2)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 },
  input: { width: "100%", background: "var(--bg3)", border: "1px solid", borderRadius: 9, padding: "10px 13px", fontSize: 14, color: "var(--text)", outline: "none", boxSizing: "border-box" },
  btn:   { width: "100%", background: "var(--green)", color: "#fff", border: "none", borderRadius: 9, padding: 13, fontSize: 15, fontWeight: 700, marginTop: 8 },
};