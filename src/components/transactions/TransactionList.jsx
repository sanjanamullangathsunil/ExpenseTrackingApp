import TransactionItem from "./TransactionItem";
import EmptyState from "../common/EmptyState";

export default function TransactionList({ transactions, onAdd }) {
  if (!transactions.length) {
    return (
      <EmptyState
        icon="💸"
        title="No transactions found"
        desc="Add your first income or expense to get started"
        action={{ label: "+ Add Transaction", onClick: onAdd }}
      />
    );
  }
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {transactions.map(tx => <TransactionItem key={tx.id} tx={tx} />)}
    </div>
  );
}