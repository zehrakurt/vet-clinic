export default function Footer() {
  return (
    <footer style={{ padding: '6rem 0 3rem', background: 'var(--card-dark)', color: 'white', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '-20%', right: '-5%', width: '500px', height: '500px', background: 'var(--card-tan)', borderRadius: '50%', filter: 'blur(150px)', opacity: 0.15 }}></div>
      <div style={{ position: 'absolute', bottom: '-20%', left: '-5%', width: '400px', height: '400px', background: 'var(--accent)', borderRadius: '50%', filter: 'blur(150px)', opacity: 0.1 }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="footer-top">
          <div style={{ flex: '1 1 300px' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--accent)' }}>🐾 Patidostu</h2>
            <p style={{ maxWidth: '350px', opacity: 0.85, fontSize: '1rem', lineHeight: 1.7 }}>
              Dostlarınızın sağlığı ve mutluluğu, yaptığımız her işin merkezindedir. Uzman kadromuzla sevgi dolu bir bakım sunuyoruz.
            </p>
          </div>

          <div className="footer-links">
            <div style={{ minWidth: '150px' }}>
              <h4 style={{ marginBottom: '1.5rem', fontSize: '1.2rem', color: 'var(--card-cream)' }}>Hızlı Menü</h4>
              <ul className="footer-nav" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', opacity: 0.8, fontSize: '0.95rem' }}>
                <li>Hakkımızda</li>
                <li>Hizmetlerimiz</li>
                <li>Randevu</li>
                <li>İletişim</li>
              </ul>
            </div>
            <div style={{ minWidth: '150px' }}>
              <h4 style={{ marginBottom: '1.5rem', fontSize: '1.2rem', color: 'var(--card-cream)' }}>Destek</h4>
              <ul className="footer-nav" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', opacity: 0.8, fontSize: '0.95rem' }}>
                <li>S.S.S</li>
                <li>Gizlilik Politikası</li>
                <li>Kullanım Şartları</li>
              </ul>
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '4rem', opacity: 0.5, fontSize: '0.85rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '2rem' }}>
          © {new Date().getFullYear()} Patidostu Veteriner Kliniği. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  );
}
