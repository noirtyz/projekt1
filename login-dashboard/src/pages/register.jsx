import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../AuthContext';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      alert('Masukkan email dan password');
      return;
    }
    const re = /\S+@\S+\.\S+/;
    if (!re.test(email)) {
      alert('Masukkan alamat email yang valid');
      return;
    }
    if (password !== confirm) {
      alert('Password konfirmasi tidak cocok');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const res = register({ email, password });
      setLoading(false);
      if (res.ok) {
        navigate('/dashboard');
      } else {
        alert(res.error || 'Gagal mendaftar');
      }
    }, 500);
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-left">
        <h3 className="store-name">Toko Buku Kita</h3>
        <div className="store-tag">Buat akun baru</div>
      </div>

      <div className="auth-card">
        <h2 className="title">Daftar Akun</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-group">
            <label>Email</label>
            <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoFocus />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Konfirmasi Password</label>
            <input className="input" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
          </div>

          <div className="actions">
            <div>
              <button className="btn primary" type="submit" disabled={loading}>{loading ? 'Mendaftar...' : 'Daftar'}</button>
            </div>
          </div>
        </form>

        <div className="small-note">Sudah punya akun? <a href="/login">Masuk</a></div>
      </div>
    </div>
  );
}
