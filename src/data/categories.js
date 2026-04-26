export const EXPENSE_CATEGORIES = [
  { id: "food",       label: "Food & Dining",   icon: "🍜", color: "#f59e0b" },
  { id: "transport",  label: "Transport",        icon: "🚗", color: "#3b82f6" },
  { id: "shopping",   label: "Shopping",         icon: "🛍️", color: "#a855f7" },
  { id: "utilities",  label: "Utilities",        icon: "⚡", color: "#14b8a6" },
  { id: "health",     label: "Health",           icon: "💊", color: "#f43f5e" },
  { id: "rent",       label: "Rent",             icon: "🏠", color: "#6366f1" },
  { id: "education",  label: "Education",        icon: "📚", color: "#22c55e" },
  { id: "entertain",  label: "Entertainment",    icon: "🎬", color: "#ec4899" },
  { id: "savings",    label: "Savings",          icon: "🏦", color: "#0ea5e9" },
  { id: "other",      label: "Other",            icon: "📦", color: "#78716c" },
];

export const INCOME_CATEGORIES = [
  { id: "salary",     label: "Salary",           icon: "💼", color: "#22c55e" },
  { id: "freelance",  label: "Freelance",        icon: "💻", color: "#3b82f6" },
  { id: "business",   label: "Business",         icon: "🏢", color: "#a855f7" },
  { id: "investment", label: "Investment",       icon: "📈", color: "#f59e0b" },
  { id: "gift",       label: "Gift",             icon: "🎁", color: "#ec4899" },
  { id: "other_inc",  label: "Other Income",     icon: "💰", color: "#14b8a6" },
];

export const getCategoryMeta = (id) =>
  [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES].find(c => c.id === id) ||
  { id, label: id, icon: "📦", color: "#78716c" };