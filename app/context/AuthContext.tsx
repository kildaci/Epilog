import { createContext, ReactNode, useContext, useState } from 'react';

type AuthContextType = {
  isLoggedIn: boolean;
  isGuest: boolean;
  login: () => void;
  guestLogin: () => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isGuest, setIsGuest] = useState(false);

  const login = () => {
    setIsLoggedIn(true);
    setIsGuest(false);
  };

  const guestLogin = () => {
    setIsLoggedIn(true);
    setIsGuest(true);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setIsGuest(false);
  };

  return (
    <AuthContext.Provider
      value={{ isLoggedIn, isGuest, login, guestLogin, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
