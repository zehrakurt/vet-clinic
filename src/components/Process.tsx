import { CalendarCheck, Stethoscope, HeartPulse } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      number: "01",
      icon: <CalendarCheck size={40} color="var(--card-tan)" />,
      title: "Randevu Oluşturun",
      description: "Web sitemizden veya telefonla bize ulaşarak, sizin ve dostunuz için en uygun zamana randevu alın."
    },
    {
      number: "02",
      icon: <Stethoscope size={40} color="var(--card-tan)" />,
      title: "Detaylı Muayene",
      description: "Uzman hekimlerimiz, kliniğimizin rahat ortamında dostunuzu detaylı bir şekilde muayene eder."
    },
    {
      number: "03",
      icon: <HeartPulse size={40} color="var(--card-tan)" />,
      title: "Tedavi ve İyileşme",
      description: "Gereken tedavi modern cihazlarla uygulanır ve iyileşme süreci titizlikle takip edilir."
    }
  ];

  return (
    <section className="section-padding" style={{ background: 'white' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h2 style={{ fontSize: '2.5rem', color: 'var(--card-dark)', marginBottom: '1rem' }}>
            Sağlığa Giden <span style={{ color: 'var(--card-tan)' }}>Adımlar</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
            Dostunuzun sağlığı için uyguladığımız şeffaf ve güvenilir süreç.
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '2rem',
          position: 'relative'
        }}>
          {steps.map((step, i) => (
            <div key={i} style={{ 
              position: 'relative',
              background: 'var(--bg-main)',
              padding: '3rem 2rem',
              borderRadius: 'var(--radius-lg)',
              textAlign: 'center',
              boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
              border: '1px solid rgba(0,0,0,0.02)'
            }}>
              <div style={{ 
                position: 'absolute', 
                top: '20px', 
                right: '20px', 
                fontSize: '5rem', 
                fontWeight: 800, 
                color: 'rgba(0,0,0,0.08)',
                lineHeight: 1
              }}>
                {step.number}
              </div>
              <div style={{ 
                width: '80px', 
                height: '80px', 
                background: 'white', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 1.5rem',
                boxShadow: '0 10px 20px rgba(0,0,0,0.05)'
              }}>
                {step.icon}
              </div>
              <h3 style={{ fontSize: '1.4rem', color: 'var(--card-dark)', marginBottom: '1rem' }}>{step.title}</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
