import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(() => {
    try {
      const saved = localStorage.getItem('swiftparcel_auth');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // Ignore malformed storage
    }
    return { customer: null, token: null, role: null };
  });

  const login = (customer, token) => {
    const nextState = {
      customer,
      token,
      role: customer?.role || null,
    };
    setAuth(nextState);
    localStorage.setItem('swiftparcel_auth', JSON.stringify(nextState));
  };

  const logout = () => {
    const emptyState = { customer: null, token: null, role: null };
    setAuth(emptyState);
    localStorage.removeItem('swiftparcel_auth');
  };

  return (
    <AuthContext.Provider value={{ ...auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
