import { Shield, Clock, HeartHandshake, Sparkles } from 'lucide-react';

export default function WhyUs() {
  const features = [
    {
      icon: <Shield size={32} color="var(--card-tan)" />,
      title: "Güvenilir Uzmanlık",
      description: "Yılların deneyimine sahip uzman veteriner hekimlerimizle, dostunuzun sağlığı emin ellerde."
    },
    {
      icon: <Clock size={32} color="var(--card-tan)" />,
      title: "7/24 Kesintisiz Hizmet",
      description: "Acil durumlar için her zaman hazır, nöbetçi veteriner hizmetimizle yanınızdayız."
    },
    {
      icon: <HeartHandshake size={32} color="var(--card-tan)" />,
      title: "Sevgi Dolu Yaklaşım",
      description: "Her hastamızı kendi aile üyemiz gibi görüyor, stresten uzak bir tedavi ortamı sunuyoruz."
    },
    {
      icon: <Sparkles size={32} color="var(--card-tan)" />,
      title: "Modern Teknoloji",
      description: "En güncel tıbbi cihazlar ve laboratuvar donanımlarıyla hızlı ve kesin sonuçlar alıyoruz."
    }
  ];

  return (
    <section className="section-padding" style={{ background: 'white' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h2 style={{ fontSize: '2.5rem', color: 'var(--card-dark)', marginBottom: '1rem' }}>
            Neden <span style={{ color: 'var(--card-tan)' }}>Patidostu?</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
            Dostlarınız için sıradan bir klinikten çok daha fazlasını sunuyoruz. Bizi farklı kılan değerlerimiz.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2.5rem' }}>
          {features.map((feature, i) => (
            <div key={i} style={{ 
              textAlign: 'center', 
              padding: '2.5rem 1.5rem', 
              borderRadius: 'var(--radius-lg)', 
              background: 'var(--bg-main)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              cursor: 'pointer'
            }} className="why-us-card">
              <div style={{ 
                width: '70px', 
                height: '70px', 
                background: 'white', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 1.5rem',
                boxShadow: '0 10px 20px rgba(0,0,0,0.05)'
              }}>
                {feature.icon}
              </div>
              <h3 style={{ fontSize: '1.3rem', color: 'var(--card-dark)', marginBottom: '1rem' }}>{feature.title}</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
