import { createContext, useState, useContext, useEffect } from "react";
import { login, getCurrentUser } from "../services/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const isAuthenticated = Boolean(user);

  useEffect(() => {
    const restoreSession = () => {
      const currentUser = getCurrentUser();

      if (currentUser) {
        setUser(currentUser);
      }

      setLoading(false);
    };

    restoreSession();
  }, []);

  const handleLogin = async (formData) => {
    const res = await login(formData);

    console.log("Login response:", res);
    console.log("User returned:", res.user);

    setUser(res.user);
    localStorage.setItem("token", res.token);

    return res;
  };

  function logout() {
    setUser(null);
    localStorage.removeItem("token");
  }

  const value = {
    user,
    isAuthenticated,
    loading,
    handleLogin,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
