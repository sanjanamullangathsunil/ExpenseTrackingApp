import { useAuth } from "../../context/AuthContext";

export default function Navbar({ currentPage, setCurrentPage }) {
  const { user, logout } = useAuth();

  const links = [
    { page: "dashboard",    icon: "◈", label: "Dashboard" },
    { page: "transactions", icon: "≡", label: "Transactions" },
    { page: "analytics",    icon: "⌇", label: "Analytics" },
  ];

  return (
    <nav style={s.nav}>
      <div style={s.logo} onClick={() => setCurrentPage("dashboard")}>
        <span style={s.logoIcon}>◎</span>
        <span style={s.logoText}>SpendWise</span>
      </div>

      <div style={s.links}>
        {links.map(({ page, icon, label }) => (
          <button
            key={page}
            style={{ ...s.link, ...(currentPage === page ? s.activeLink : {}) }}
            onClick={() => setCurrentPage(page)}
          >
            <span style={s.linkIcon}>{icon}</span>
            {label}
          </button>
        ))}
      </div>

      {user && (
        <div style={s.userArea}>
          <div style={s.avatar}>{user.avatar}</div>
          <span style={s.userName}>{user.name.split(" ")[0]}</span>
          <button style={s.logoutBtn} onClick={logout} title="Logout">⏏</button>
        </div>
      )}
    </nav>
  );
}

const s = {
  nav: {
    background: "rgba(26,29,39,0.95)",
    backdropFilter: "blur(12px)",
    borderBottom: "1px solid var(--border)",
    padding: "0 32px",
    height: 60,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  logo:     { display: "flex", alignItems: "center", gap: 10, cursor: "pointer" },
  logoIcon: { fontSize: 22, color: "var(--green)" },
  logoText: { fontSize: 18, fontWeight: 700, color: "var(--text)", letterSpacing: "-0.3px" },
  links:    { display: "flex", alignItems: "center", gap: 2 },
  link: {
    background: "none", border: "none",
    padding: "7px 14px", borderRadius: 8,
    fontSize: 14, fontWeight: 500, color: "var(--text2)",
    display: "flex", alignItems: "center", gap: 6,
  },
  activeLink: { color: "var(--text)", background: "var(--bg3)" },
  linkIcon:   { fontSize: 16, opacity: 0.8 },
  userArea:   { display: "flex", alignItems: "center", gap: 10 },
  avatar: {
    width: 34, height: 34, borderRadius: "50%",
    background: "linear-gradient(135deg,#22c55e,#14b8a6)",
    color: "#fff", display: "flex", alignItems: "center",
    justifyContent: "center", fontSize: 13, fontWeight: 700,
  },
  userName:  { fontSize: 14, fontWeight: 600, color: "var(--text)" },
  logoutBtn: {
    background: "var(--bg3)", border: "1px solid var(--border)",
    borderRadius: 8, padding: "6px 10px", fontSize: 14, color: "var(--text2)",
  },
};