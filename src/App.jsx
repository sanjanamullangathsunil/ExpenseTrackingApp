import { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { TransactionsProvider } from "./context/TransactionsContext";
import Navbar from "./components/common/Navbar";
import DashboardPage from "./pages/DashboardPage";
import TransactionsPage from "./pages/TransactionsPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";

function AppContent() {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState("dashboard");

  if (!user) {
    return currentPage === "register"
      ? <Register setCurrentPage={setCurrentPage} />
      : <Login setCurrentPage={setCurrentPage} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":    return <DashboardPage setCurrentPage={setCurrentPage} />;
      case "transactions": return <TransactionsPage />;
      case "analytics":    return <AnalyticsPage />;
      default:             return <DashboardPage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <>
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {renderPage()}
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <TransactionsProvider>
        <AppContent />
      </TransactionsProvider>
    </AuthProvider>
  );
}