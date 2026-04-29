'use client';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: "Ayşe Yılmaz",
      pet: "Tarçın'ın Annesi",
      text: "Patidostu kliniğine Tarçın'ın aşıları için geliyoruz. İçerisi o kadar ferah ve temiz ki, Tarçın bile veteriner korkusunu yendi. Doktorların ilgisi muazzam.",
    },
    {
      name: "Caner Kaya",
      pet: "Leo'nun Babası",
      text: "Leo'nun geçirdiği küçük operasyonda gösterdikleri özen için ne kadar teşekkür etsem az. Her adımı bize detaylıca anlattılar, içimiz çok rahattı.",
    },
    {
      name: "Elif Şahin",
      pet: "Mia'nın Annesi",
      text: "Kuaför hizmetlerinden çok memnunuz. Mia her seferinde mis gibi ve strese girmeden geri dönüyor. Ekip gerçekten hayvanları çok seviyor.",
    }
  ];

  return (
    <section className="section-padding" style={{ background: 'var(--bg-main)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', color: 'var(--card-dark)', marginBottom: '1rem' }}>
            Mutlu <span style={{ color: 'var(--card-tan)' }}>Dostlarımız</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
            Bizi biz yapan, dostlarımızın sağlığına kavuştuktan sonraki mutlulukları ve ailelerinin bize duyduğu güvendir.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {reviews.map((review, i) => (
            <div key={i} className="glass-card" style={{ 
              background: 'white', 
              border: 'none', 
              boxShadow: '0 15px 35px rgba(0,0,0,0.05)',
              padding: '2.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}>
              <div style={{ display: 'flex', gap: '0.2rem', color: 'var(--accent)' }}>
                {[1, 2, 3, 4, 5].map(star => <Star key={star} size={18} fill="currentColor" />)}
              </div>
              <p style={{ color: 'var(--text-main)', fontStyle: 'italic', lineHeight: 1.6, flexGrow: 1 }}>
                "{review.text}"
              </p>
              <div style={{ marginTop: '1rem', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '1rem' }}>
                <h4 style={{ color: 'var(--card-dark)', fontWeight: 600 }}>{review.name}</h4>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{review.pet}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
