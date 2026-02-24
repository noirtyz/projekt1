import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  // users storage for demo (email + password). In real app use server-side auth.
  const [users, setUsers] = useState(() => {
    try {
      const raw = localStorage.getItem('users');
      return raw ? JSON.parse(raw) : [];
    } catch (err) {
      return [];
    }
  });

  useEffect(() => {
    if (user) localStorage.setItem('user', JSON.stringify(user));
    else localStorage.removeItem('user');
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem('users', JSON.stringify(users));
    } catch (err) {
      // ignore
    }
  }, [users]);

  // ensure default admin exists
  useEffect(() => {
    const found = users.find((u) => u.email === 'admin@admin.com');
    if (!found) {
      const admin = { email: 'admin@admin.com', password: '123', name: 'admin', role: 'admin' };
      setUsers((prev) => [...prev, admin]);
    }
  }, []);

  // login returns true if success, false otherwise
  const login = ({ email, password }) => {
    if (!email || !password) return false;
    const found = users.find((u) => u.email === email && u.password === password);
    if (found) {
      const { password: _p, ...rest } = found;
      setUser(rest);
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  // registers a new user; returns { ok: true } or { ok: false, error }
  const register = ({ email, password }) => {
    if (!email || !password) return { ok: false, error: 'Email dan password diperlukan' };
    const exists = users.find((u) => u.email === email);
    if (exists) return { ok: false, error: 'Email sudah terdaftar' };
    const name = email.split('@')[0];
    const userObj = { email, password, name, role: 'user' };
    setUsers((prev) => [...prev, userObj]);
    setUser({ email, name, role: 'user' });
    return { ok: true };
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}
