import { useState } from "react";
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from "../../data/categories";
import { useTransactions } from "../../context/TransactionsContext";
import Modal from "../common/Modal";

export default function TransactionForm({ onClose, editTx = null }) {
  const { addTransaction, editTransaction } = useTransactions();
  const [type, setType] = useState(editTx?.type || "expense");
  const [form, setForm] = useState({
    description: editTx?.description || "",
    amount:      editTx?.amount      || "",
    category:    editTx?.category    || "",
    date:        editTx?.date        || new Date().toISOString().split("T")[0],
  });
  const [errors, setErrors] = useState({});

  const categories = type === "expense" ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  const validate = () => {
    const e = {};
    if (!form.description.trim())                  e.description = "Description is required";
    if (!form.amount || +form.amount <= 0)          e.amount      = "Enter a valid amount";
    if (!form.category)                             e.category    = "Please select a category";
    if (!form.date)                                 e.date        = "Date is required";
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const tx = { ...form, amount: parseFloat(form.amount), type };
    if (editTx) editTransaction({ ...editTx, ...tx });
    else        addTransaction(tx);
    onClose();
  };

  const fieldStyle = (key) => ({
    width: "100%",
    background: "var(--bg3)",
    border: `1px solid ${errors[key] ? "var(--red)" : "var(--border)"}`,
    borderRadius: 9, padding: "10px 13px",
    fontSize: 14, color: "var(--text)", outline: "none", boxSizing: "border-box",
  });

  return (
    <Modal title={editTx ? "Edit Transaction" : "Add Transaction"} onClose={onClose}>
      {/* Type Toggle */}
      <div style={s.typeRow}>
        {["expense", "income"].map(t => (
          <button
            key={t}
            style={{ ...s.typeBtn, ...(type === t ? (t === "expense" ? s.expActive : s.incActive) : {}) }}
            onClick={() => { setType(t); setForm(f => ({ ...f, category: "" })); }}
          >
            {t === "expense" ? "↓ Expense" : "↑ Income"}
          </button>
        ))}
      </div>

      <div style={s.grid}>
        {/* Description */}
        <div style={s.field}>
          <label style={s.label}>Description *</label>
          <input
            style={fieldStyle("description")}
            placeholder="e.g. Monthly Rent"
            value={form.description}
            onChange={e => { setForm(f => ({ ...f, description: e.target.value })); setErrors(er => ({ ...er, description: "" })); }}
          />
          {errors.description && <p style={s.err}>{errors.description}</p>}
        </div>

        {/* Amount */}
        <div style={s.field}>
          <label style={s.label}>Amount (₹) *</label>
          <input
            style={fieldStyle("amount")}
            type="number" placeholder="0"
            value={form.amount}
            onChange={e => { setForm(f => ({ ...f, amount: e.target.value })); setErrors(er => ({ ...er, amount: "" })); }}
          />
          {errors.amount && <p style={s.err}>{errors.amount}</p>}
        </div>

        {/* Category */}
        <div style={s.field}>
          <label style={s.label}>Category *</label>
          <div style={s.catGrid}>
            {categories.map(cat => (
              <button
                key={cat.id}
                style={{
                  ...s.catBtn,
                  ...(form.category === cat.id
                    ? { borderColor: cat.color, color: cat.color, background: cat.color + "15" }
                    : {}),
                }}
                onClick={() => { setForm(f => ({ ...f, category: cat.id })); setErrors(er => ({ ...er, category: "" })); }}
              >
                <span style={{ fontSize: 16 }}>{cat.icon}</span>
                <span style={{ fontSize: 10, lineHeight: 1.2 }}>{cat.label.split(" ")[0]}</span>
              </button>
            ))}
          </div>
          {errors.category && <p style={s.err}>{errors.category}</p>}
        </div>

        {/* Date */}
        <div style={s.field}>
          <label style={s.label}>Date *</label>
          <input
            style={fieldStyle("date")}
            type="date" value={form.date}
            onChange={e => { setForm(f => ({ ...f, date: e.target.value })); setErrors(er => ({ ...er, date: "" })); }}
          />
          {errors.date && <p style={s.err}>{errors.date}</p>}
        </div>
      </div>

      <div style={s.actions}>
        <button style={s.cancelBtn} onClick={onClose}>Cancel</button>
        <button
          style={{ ...s.submitBtn, background: type === "expense" ? "var(--red)" : "var(--green)" }}
          onClick={handleSubmit}
        >
          {editTx ? "Save Changes" : `Add ${type === "expense" ? "Expense" : "Income"}`}
        </button>
      </div>
    </Modal>
  );
}

const s = {
  typeRow:    { display: "flex", gap: 8, marginBottom: 20 },
  typeBtn:    { flex: 1, padding: "9px", borderRadius: 9, background: "var(--bg3)", border: "1px solid var(--border)", color: "var(--text2)", fontSize: 14, fontWeight: 600 },
  expActive:  { background: "var(--red-bg)", borderColor: "var(--red)", color: "var(--red)" },
  incActive:  { background: "var(--green-bg)", borderColor: "var(--green)", color: "var(--green)" },
  grid:       { display: "flex", flexDirection: "column", gap: 16 },
  field:      { display: "flex", flexDirection: "column", gap: 6 },
  label:      { fontSize: 12, fontWeight: 600, color: "var(--text2)", textTransform: "uppercase", letterSpacing: "0.05em" },
  catGrid:    { display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 6 },
  catBtn: {
    background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 8,
    padding: "8px 4px", display: "flex", flexDirection: "column",
    alignItems: "center", gap: 3, color: "var(--text2)",
  },
  err:        { fontSize: 12, color: "var(--red)", marginTop: 2 },
  actions:    { display: "flex", gap: 10, marginTop: 20 },
  cancelBtn:  { flex: 1, background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 9, padding: "11px", fontSize: 14, fontWeight: 600, color: "var(--text2)" },
  submitBtn:  { flex: 2, border: "none", borderRadius: 9, padding: "11px", fontSize: 14, fontWeight: 700, color: "#fff" },
};