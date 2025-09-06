import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [role, setRole] = useState(null); // "student" | "teacher"

  const login = (username, password) => {
    // For demo: teacher if username === "admin"
    if (username === "admin" && password === "admin") {
      setRole("teacher");
    } else {
      setRole("student");
    }
  };

  const logout = () => setRole(null);

  return (
    <AuthContext.Provider value={{ role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
