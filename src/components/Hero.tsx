'use client';
import Image from 'next/image';
import { Calendar, Stethoscope, Syringe, MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <section id="ana sayfa" style={{
      position: 'relative',
      minHeight: '120vh',
      background: 'var(--bg-main)',
      overflow: 'hidden',
      borderBottomLeftRadius: '120px',
      borderBottomRightRadius: '120px'
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 1
      }}>
        <Image
          src="/images/hero2.png"
          alt="Veteriner Hekim"
          fill
          style={{ objectFit: 'cover', objectPosition: 'center top' }}
          priority
        />
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 40%, rgba(0,0,0,0.5) 100%)'
        }}></div>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 10, width: '100%', minHeight: '100vh', paddingBottom: '10rem', display: 'flex', flexDirection: 'column' }}>


        <div className="hero-content" style={{ color: 'white', textAlign: 'center', marginTop: '12rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '1rem', opacity: 0.9 }}>
            <MapPin size={16} />
            <span style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.1em' }}>İSTANBUL, TÜRKİYE</span>
          </div>
          <h1 style={{
            fontSize: 'clamp(3.5rem, 8vw, 6rem)',
            marginBottom: '1.5rem',
            fontFamily: 'Lora, serif',
            fontWeight: 700,
            lineHeight: 1.1
          }}>
            Patidostu Veteriner Kliniği
          </h1>
          <p style={{ maxWidth: '600px', margin: '0 auto 2.5rem', opacity: 0.9, fontSize: '1.2rem', lineHeight: 1.6 }}>
            Dostlarınızın sağlığı bizim önceliğimizdir. Uzman kadromuzla her zaman yanınızdayız.
          </p>
          <button className="btn-pill" style={{
            background: 'white',
            color: 'var(--card-tan)',
            padding: '1.2rem 3.5rem',
            fontSize: '1rem'
          }}>
            Hemen Başla
          </button>
        </div>

        <div className="hero-floating-elements" style={{
          marginTop: '4rem',
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: '2rem'
        }}>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="glass-card" style={{
              width: '220px',
              padding: '1.2rem 1.5rem',
              background: 'rgba(255, 255, 255, 0.85)',
              backdropFilter: 'blur(12px)',
              borderRadius: '16px',
              border: '1px solid rgba(255,255,255,0.3)',
              boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
              textAlign: 'left'
            }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--card-tan)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Hızlı İşlem</span>
              <h3 style={{ margin: '0.3rem 0 0', color: 'var(--card-dark)', fontSize: '1.1rem', fontWeight: 600 }}>Randevu Al</h3>
            </div>

            <div className="glass-card" style={{
              width: '220px',
              padding: '1.2rem 1.5rem',
              background: 'rgba(255, 255, 255, 0.85)',
              backdropFilter: 'blur(12px)',
              borderRadius: '16px',
              border: '1px solid rgba(255,255,255,0.3)',
              boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
              textAlign: 'left'
            }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--card-tan)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Gözatın</span>
              <h3 style={{ margin: '0.3rem 0 0', color: 'var(--card-dark)', fontSize: '1.1rem', fontWeight: 600 }}>Hizmetlerimiz</h3>
            </div>
          </div>

          <div className="pills-container" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-end' }}>
            {[
              { icon: <Calendar size={20} />, label: 'Takvim' },
              { icon: <Stethoscope size={20} />, label: 'Muayene' },
              { icon: <Syringe size={20} />, label: 'Aşılama' }
            ].map((item, i) => (
              <div key={i} style={{
                background: 'rgba(255, 255, 255, 0.85)',
                backdropFilter: 'blur(12px)',
                borderRadius: '16px',
                border: '1px solid rgba(255,255,255,0.3)',
                padding: '1rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                color: 'var(--card-dark)',
                fontWeight: 600,
                fontSize: '1rem',
                minWidth: '220px',
                justifyContent: 'flex-start'
              }}>
                <span style={{ color: 'var(--card-tan)', display: 'flex' }}>{item.icon}</span>
                {item.label}
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

