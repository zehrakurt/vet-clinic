'use client';

export default function Contact() {
  return (
    <section id="iletişim" className="section-padding" style={{ background: 'var(--card-dark)', color: 'white', borderRadius: '60px 60px 0 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', marginBottom: '1rem' }}>Bizimle İletişime Geçin</h2>
          <p style={{ opacity: 0.8, fontSize: '1.1rem' }}>Dostunuz için her an yanınızdayız.</p>
        </div>

        <div style={{ maxWidth: '800px', margin: '0 auto', background: 'rgba(255,255,255,0.05)', padding: 'clamp(2rem, 5vw, 4rem)', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.8rem', opacity: 0.7 }}>Ad Soyad</label>
              <input type="text" style={inputStyle} placeholder="Adınızı girin" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.8rem', opacity: 0.7 }}>E-posta Adresi</label>
              <input type="email" style={inputStyle} placeholder="ornek@email.com" />
            </div>
            <div className="contact-form-full" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.8rem', opacity: 0.7 }}>Mesajınız</label>
              <textarea rows={4} style={inputStyle} placeholder="Mesajınızı yazın..."></textarea>
            </div>
            <div className="contact-form-full" style={{ textAlign: 'center' }}>
              <button className="btn-pill" style={{ background: 'var(--accent)', color: 'var(--card-dark)', padding: '1rem 4rem', fontSize: '1rem' }}>
                Mesajı Gönder
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

const inputStyle: React.CSSProperties = {
  background: 'rgba(255,255,255,0.08)',
  border: '1px solid rgba(255,255,255,0.15)',
  padding: '1rem 1.2rem',
  borderRadius: '15px',
  color: 'white',
  fontFamily: 'inherit',
  fontSize: '1rem',
  outline: 'none',
  width: '100%',
  transition: 'border-color 0.3s ease',
};
