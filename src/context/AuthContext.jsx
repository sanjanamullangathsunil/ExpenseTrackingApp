import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    if (email && password.length >= 6) {
      setUser({
        id: "u1",
        name: email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, l => l.toUpperCase()),
        email,
        avatar: email.slice(0, 2).toUpperCase(),
        joinedAt: new Date().toISOString(),
      });
      return { success: true };
    }
    return { success: false, message: "Invalid credentials. Password must be 6+ characters." };
  };

  const register = (name, email, password) => {
    if (name && email && password.length >= 6) {
      setUser({
        id: "u" + Date.now(),
        name, email,
        avatar: name.slice(0, 2).toUpperCase(),
        joinedAt: new Date().toISOString(),
      });
      return { success: true };
    }
    return { success: false, message: "All fields required. Password must be 6+ characters." };
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);