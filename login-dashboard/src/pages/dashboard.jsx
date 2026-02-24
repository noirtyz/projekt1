import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../AuthContext';
import { useNavigate } from 'react-router-dom';
// Book images removed

const sampleBooks = [
  { id: 1, title: 'Belajar React', author: 'A. Nulis', price: 45000, image: '/book1.jpg' },
  { id: 2, title: 'Pemrograman JS', author: 'B. Coder', price: 55000, image: '/book2.jpg' },
  { id: 3, title: 'CSS Modern', author: 'D. Designer', price: 35000, image: '/book3.jpg' },
  { id: 4, title: 'Algoritma Tepat', author: 'E. Logic', price: 75000, image: '/book4.jpg' },
  { id: 5, title: 'Dasar Basis Data', author: 'F. Admin', price: 48000, image: '/book5.jpg' },
];

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const [books, setBooks] = useState(sampleBooks);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [paymentInfo, setPaymentInfo] = useState({ items: 0, total: 0 });
  const [paymentSnapshot, setPaymentSnapshot] = useState([]);
  const [detailOpen, setDetailOpen] = useState(false);
  const [detailBook, setDetailBook] = useState(null);
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate('/login');
  };

  function addToCart(book) {
    setCart((prev) => {
      const found = prev.find((p) => p.id === book.id);
      if (found) {
        return prev.map((p) => (p.id === book.id ? { ...p, qty: p.qty + 1 } : p));
      }
      return [...prev, { ...book, qty: 1 }];
    });
  }

  function changeQty(id, delta) {
    setCart((prev) => {
      return prev
        .map((p) => (p.id === id ? { ...p, qty: p.qty + delta } : p))
        .filter((p) => p.qty > 0);
    });
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((p) => p.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  function handleCheckout() {
    if (cart.length === 0) {
      alert('Keranjang kosong. Pilih buku terlebih dahulu.');
      return;
    }
    // Tampilkan modal pembayaran yang menyertakan jumlah produk dan total
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const items = cart.reduce((s, i) => s + i.qty, 0);
    setPaymentInfo({ items, total });
    setPaymentSnapshot(cart);
    setPaymentOpen(true);
  }

  // Print receipt function
  function printReceipt() {
    try {
      const d = new Date();
      const header = `<div style="text-align:center;font-family:sans-serif;"><h3 style="margin:8px 0;">Toko Buku Kita</h3><div style="font-size:12px;color:#555;">${d.toLocaleString()}</div></div><hr/>`;
      const rows = paymentSnapshot.map(it => `<div style="display:flex;justify-content:space-between;margin:6px 0;font-size:13px;"><div style="max-width:70%;">${it.title} x${it.qty}</div><div style="min-width:80px;text-align:right;">${(it.price * it.qty).toLocaleString()}</div></div>`).join('');
      const totalHtml = `<hr/><div style="display:flex;justify-content:space-between;font-weight:700;margin-top:8px;font-size:14px;"><div>Total</div><div>${paymentInfo.total.toLocaleString()}</div></div>`;
      const win = window.open('', '_blank', 'width=400,height=600');
      win.document.write('<html><head><title>Struk Pembayaran</title></head><body style="padding:20px;font-family:sans-serif;">' + header + rows + totalHtml + '</body></html>');
      win.document.close();
      win.focus();
      win.print();
    } catch (err) {
      console.error('Gagal mencetak struk', err);
      alert('Gagal mencetak struk. Silakan coba manual.');
    }
  }

  // Close drawer with Escape
  useEffect(() => {
    if (!cartOpen) return;
    function onKey(e) { if (e.key === 'Escape') setCartOpen(false); }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cartOpen]);

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);

  function formatRp(v) { return `Rp ${v.toLocaleString()}`; }

  // Resolve image source which may be a module, a data URL, or an external URL
  function resolveImage(img) {
    if (!img) return '';
    if (typeof img === 'string') {
      if (img.startsWith('http') || img.startsWith('data:') || img.startsWith('/')) return img;
      // try to load local asset (filename), fallback to original string
      try {
        // Note: dynamic require may not include files not present at build time
        return require(`../assets/${img}`);
      } catch (err) {
        return img;
      }
    }
    return img; // probably an imported module
  }

  // Image upload and URL handlers removed per request



  return (
    <div className="page">
      <div className="card">
        <div className="dashboard-header">
          <h2>Menu Pembelian Buku</h2>
          <div>
            <span className="header-note" style={{ marginRight: 12 }}>Selamat datang, <strong>{user?.name || user?.email}</strong></span>
            <button className="btn secondary" onClick={onLogout}>Logout</button>
          </div>
        </div>

        <div className="dashboard-grid">
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h4>Daftar Buku</h4>
              <div className="small-note">Klik "Tambah" untuk memasukkan ke keranjang</div>
            </div>

            <div className="books-grid">
              {books.map((b) => (
                <div key={b.id} className="book-card">
                  <div className="book-cover"><img src={resolveImage(b.image)} alt={b.title} className="book-cover-img" /></div>
                  <div>
                    <div className="book-title">{b.title}</div>
                    <div className="book-author">{b.author}</div>
                    <div style={{ marginTop: 8, fontWeight: 700 }}>{formatRp(b.price)}</div>


                  </div>

                  <div className="book-actions">
                    <button className="btn" onClick={() => addToCart(b)}>Tambah</button>
                    <button className="btn secondary" onClick={() => { setDetailBook(b); setDetailOpen(true); }}>Detail</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating cart button */}
        <button className="float-cart-btn" onClick={() => setCartOpen(true)} aria-label="Buka keranjang">
          <span className="cart-ico">🛒</span>
          {totalItems > 0 && <span className="badge">{totalItems}</span>}
        </button>

        {/* Cart drawer overlay */}
        {cartOpen && (
          <div className="cart-drawer-overlay" onClick={() => setCartOpen(false)}>
            <div className="cart-drawer-panel" onClick={(e) => e.stopPropagation()}>
              <div className="cart-drawer-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h4>Keranjang ({totalItems})</h4>
                <div>
                  <button className="btn secondary" onClick={() => setCartOpen(false)}>Tutup</button>
                </div>
              </div>

              <div className="cart">
                {cart.length === 0 && <div className="small-note">Keranjang kosong — tambahkan buku.</div>}

                {cart.map((it) => (
                  <div key={it.id} className="cart-item">
                    <img src={resolveImage(it.image)} alt={it.title} style={{ width: 54, height: 54, borderRadius: 6, objectFit: 'cover' }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700 }}>{it.title}</div>
                      <div className="small-note">{formatRp(it.price)}</div>
                      <div className="qty" style={{ marginTop: 8 }}>
                        <button onClick={() => changeQty(it.id, -1)}>-</button>
                        <span style={{ padding: '0 8px' }}>{it.qty}</span>
                        <button onClick={() => changeQty(it.id, +1)}>+</button>
                        <button className="btn secondary" style={{ marginLeft: 8 }} onClick={() => removeFromCart(it.id)}>Hapus</button>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="checkout">
                  <div className="total">Total: {formatRp(totalPrice)}</div>
                  <div>
                    <button className="btn" onClick={handleCheckout} disabled={cart.length===0}>Bayar</button>
                    <button className="btn secondary" onClick={clearCart} style={{ marginLeft: 8 }}>Bersihkan</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Payment modal (with receipt) */}
        {paymentOpen && (
          <div className="payment-modal-overlay" onClick={() => setPaymentOpen(false)}>
            <div className="payment-modal" onClick={(e) => e.stopPropagation()}>
              <h3>Pembayaran Berhasil 🎉</h3>

              <div className="receipt">
                <div className="receipt-header">
                  <div style={{ fontWeight: 700, fontSize: 16 }}>Toko Buku Kita</div>
                  <div className="small-note">Kasir: <strong>{user?.name || user?.email}</strong></div>
                  <div className="small-note">{(new Date()).toLocaleString()}</div>
                </div>

                <div className="receipt-body" style={{ marginTop: 12 }}>
                  {paymentSnapshot.length === 0 && <div className="small-note">Tidak ada item.</div>}
                  {paymentSnapshot.map((it) => (
                    <div key={it.id} className="receipt-row" style={{ display: 'flex', justifyContent: 'space-between', margin: '6px 0' }}>
                      <div style={{ maxWidth: '70%' }}>{it.title} x{it.qty}</div>
                      <div style={{ minWidth: 80, textAlign: 'right' }}>{formatRp(it.price * it.qty)}</div>
                    </div>
                  ))}
                </div>

                <div className="receipt-footer" style={{ marginTop: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                    <div>Total</div>
                    <div>{formatRp(paymentInfo.total)}</div>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 12, display: 'flex', gap: 8, justifyContent: 'center' }}>
                <button className="btn primary" onClick={printReceipt}>Cetak Struk</button>
                <button className="btn" onClick={() => { setPaymentOpen(false); clearCart(); }}>Selesai</button>
              </div>
            </div>
          </div>
        )}

        {/* Detail modal */}
        {detailOpen && detailBook && (
          <div className="detail-modal-overlay" onClick={() => setDetailOpen(false)}>
            <div className="detail-modal" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setDetailOpen(false)}>✕</button>
              
              <div className="detail-content">
                <div className="detail-image">
                  <img src={resolveImage(detailBook.image)} alt={detailBook.title} />
                </div>
                
                <div className="detail-info">
                  <h2>{detailBook.title}</h2>
                  <div className="detail-author">Penulis: {detailBook.author}</div>
                  
                  <div className="detail-price">
                    <span className="label">Harga:</span>
                    <span className="price">{formatRp(detailBook.price)}</span>
                  </div>
                  
                  <div className="detail-description">
                    <p>Buku berkualitas dengan konten terbaik dari penulis terpercaya.</p>
                  </div>
                  
                  <div className="detail-actions">
                    <button className="btn primary" onClick={() => { addToCart(detailBook); setDetailOpen(false); }}>Tambah ke Keranjang</button>
                    <button className="btn secondary" onClick={() => setDetailOpen(false)}>Tutup</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
