import { useState } from "react";
import { getCategoryMeta } from "../../data/categories";
import { formatCurrency, formatDate } from "../../utils/helpers";
import { useTransactions } from "../../context/TransactionsContext";
import TransactionForm from "./TransactionForm";

export default function TransactionItem({ tx }) {
  const { deleteTransaction } = useTransactions();
  const [showEdit, setShowEdit] = useState(false);
  const [confirm,  setConfirm]  = useState(false);
  const meta = getCategoryMeta(tx.category);

  return (
    <>
      <div style={s.item}>
        <div style={{ ...s.catIcon, background: meta.color + "18" }}>
          <span style={{ fontSize: 18 }}>{meta.icon}</span>
        </div>

        <div style={s.info}>
          <span style={s.desc}>{tx.description}</span>
          <div style={s.meta}>
            <span style={{ ...s.badge, background: meta.color + "18", color: meta.color }}>
              {meta.label}
            </span>
            <span style={s.date}>{formatDate(tx.date)}</span>
          </div>
        </div>

        <div style={{ ...s.amount, color: tx.type === "income" ? "var(--green)" : "var(--red)" }}>
          {tx.type === "income" ? "+" : "-"}{formatCurrency(tx.amount)}
        </div>

        <div style={s.actions}>
          <button style={s.actionBtn} onClick={() => setShowEdit(true)} title="Edit">✎</button>
          {confirm ? (
            <button
              style={{ ...s.actionBtn, color: "var(--red)", fontSize: 11, width: "auto", padding: "0 8px" }}
              onClick={() => deleteTransaction(tx.id)}
            >
              Sure?
            </button>
          ) : (
            <button style={s.actionBtn} onClick={() => setConfirm(true)} title="Delete">✕</button>
          )}
        </div>
      </div>

      {showEdit && <TransactionForm editTx={tx} onClose={() => setShowEdit(false)} />}
    </>
  );
}

const s = {
  item: {
    display: "flex", alignItems: "center", gap: 12,
    padding: "13px 16px", borderRadius: 10,
    background: "var(--bg2)", border: "1px solid var(--border)",
    animation: "fadeIn 0.25s ease",
  },
  catIcon: {
    width: 42, height: 42, borderRadius: 10, flexShrink: 0,
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  info:   { flex: 1, minWidth: 0 },
  desc:   { fontSize: 14, fontWeight: 500, color: "var(--text)", display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  meta:   { display: "flex", alignItems: "center", gap: 8, marginTop: 4 },
  badge:  { fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 20 },
  date:   { fontSize: 12, color: "var(--text3)" },
  amount: { fontSize: 15, fontWeight: 700, fontFamily: "'DM Mono', monospace", whiteSpace: "nowrap" },
  actions:   { display: "flex", gap: 4, flexShrink: 0 },
  actionBtn: {
    background: "var(--bg3)", border: "1px solid var(--border)",
    borderRadius: 7, width: 28, height: 28, fontSize: 13,
    color: "var(--text2)", display: "flex", alignItems: "center", justifyContent: "center",
  },
};