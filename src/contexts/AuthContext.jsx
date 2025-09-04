import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("access_token") || null);
  const [role, setRole] = useState(localStorage.getItem("role") || null);

  // Fonction de connexion
  const login = (data) => {
    localStorage.setItem("access_token", data.access_token);
    localStorage.setItem("role", data.role);
    setToken(data.access_token);
    setRole(data.role);
    setUser(data.user)
  };

  // Fonction de déconnexion
  const logout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("role");
    setToken(null);
    setRole(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token,user, role, login, logout,setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
