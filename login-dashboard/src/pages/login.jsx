import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../AuthContext';
import Logo from '../assets/bookstore.svg';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const { login, user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) navigate('/dashboard');
  }, [user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      alert('Masukkan email dan password');
      return;
    }
    // simple email format check
    const re = /\S+@\S+\.\S+/;
    if (!re.test(email)) {
      alert('Masukkan alamat email yang valid');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const ok = login({ email, password });
      setLoading(false);
      if (!ok) {
        alert('Email atau password salah');
      }
      // on success, effect navigates to /dashboard
    }, 500);
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-left">
        <img src={Logo} alt="Toko Buku" className="store-logo" />
        <h3 className="store-name">Toko Buku Kita</h3>
        <div className="store-tag">Sistem Kasir - Versi Demo</div>
        <div className="supporting-note">Cepat, sederhana, dan cocok untuk toko buku kecil.</div>
      </div>

      <div className="auth-card">
        <h2 className="title">Akun Kasir</h2>
        <div className="subtitle">Masuk untuk memulai transaksi</div>

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-group">
            <label>Email</label>
            <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoFocus />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>

          <div className="actions">
            <label className="remember">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
              Ingat saya
            </label>

            <div>
              <button className="btn primary" type="submit" disabled={loading}>{loading ? 'Masuk...' : 'Masuk ke Kasir'}</button>
            </div>
          </div>
        </form>

        <div className="small-note">Tidak perlu akun nyata — ini demo. Untuk demo, masukkan data apa saja.<br/>Belum punya akun? <a href="/register">Daftar</a></div>
      </div>
    </div>
  );
}
