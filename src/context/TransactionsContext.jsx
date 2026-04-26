import { createContext, useContext, useReducer, useMemo } from "react";
import { seedTransactions } from "../data/seedData";
import { groupByMonth, getMonthSummary, getCategoryTotals } from "../utils/helpers";

const TransactionsContext = createContext(null);

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD":    return [{ ...action.payload, id: Date.now().toString() }, ...state];
    case "DELETE": return state.filter(t => t.id !== action.id);
    case "EDIT":   return state.map(t => t.id === action.payload.id ? action.payload : t);
    default:       return state;
  }
};

export function TransactionsProvider({ children }) {
  const [transactions, dispatch] = useReducer(reducer, seedTransactions);

  const addTransaction    = (tx) => dispatch({ type: "ADD",    payload: tx });
  const deleteTransaction = (id) => dispatch({ type: "DELETE", id });
  const editTransaction   = (tx) => dispatch({ type: "EDIT",   payload: tx });

  const byMonth = useMemo(() => groupByMonth(transactions), [transactions]);

  const getMonthlySummary    = (key) => getMonthSummary(byMonth[key] || []);
  const getMonthTransactions = (key) => byMonth[key] || [];
  const getMonthCategories   = (key) => getCategoryTotals(byMonth[key] || []);

  const allMonths = useMemo(
    () => Object.keys(byMonth).sort((a, b) => b.localeCompare(a)),
    [byMonth]
  );

  const last6MonthsTrend = useMemo(() => {
    const now = new Date();
    return Array.from({ length: 6 }, (_, i) => {
      const d   = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      const sum = getMonthlySummary(key);
      return { key, month: d.toLocaleString("en-IN", { month: "short" }), ...sum };
    });
  }, [byMonth]);

  return (
    <TransactionsContext.Provider value={{
      transactions, addTransaction, deleteTransaction, editTransaction,
      byMonth, getMonthlySummary, getMonthTransactions, getMonthCategories,
      allMonths, last6MonthsTrend,
    }}>
      {children}
    </TransactionsContext.Provider>
  );
}

export const useTransactions = () => useContext(TransactionsContext);