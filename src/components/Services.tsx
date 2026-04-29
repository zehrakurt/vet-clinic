'use client';
import { Syringe, Scissors, Activity, Microscope, Heart, Home } from 'lucide-react';

const iconColor = "rgba(255,255,255,0.85)";
const iconColorDark = "var(--card-tan)";

export default function Services() {
  return (
    <section id="hizmetler" className="section-padding services-section" style={{ marginTop: '-8rem', position: 'relative', zIndex: 20 }}>
      <div className="container">
        <div className="bento-grid">
          <div className="bento-card" style={{ background: 'var(--card-tan)', color: 'white' }}>
            <Syringe size={40} color={iconColor} />
            <h3 style={{ marginTop: '1.5rem' }}>Aşılama</h3>
            <p style={{ marginTop: '1rem', fontSize: '0.9rem', opacity: 0.9 }}>
              Dostlarımızı hastalıklardan korumak için güncel aşı takvimlerini titizlikle takip ediyoruz.
            </p>
          </div>

          <div className="bento-card" style={{ background: 'var(--card-cream)', color: 'var(--card-dark)', transform: 'translateY(3rem)' }}>
            <Scissors size={50} color={iconColorDark} />
            <h3 style={{ marginTop: '1.5rem' }}>Bakım & Kuaför</h3>
            <p style={{ marginTop: '1rem', fontSize: '0.9rem' }}>
              Profesyonel kesim, banyo ve hijyen hizmetleriyle onların konforunu sağlıyoruz.
            </p>
          </div>

          <div className="bento-card" style={{ background: 'var(--card-dark)', color: 'white' }}>
            <Activity size={40} color={iconColor} />
            <h3 style={{ marginTop: '1.5rem' }}>Cerrahi</h3>
            <p style={{ marginTop: '1rem', fontSize: '0.9rem', opacity: 0.9 }}>
              Modern ameliyathanemizde uzman ekibimizle cerrahi müdahaleler gerçekleştiriyoruz.
            </p>
          </div>

          <div className="bento-card" style={{ background: 'var(--card-cream)', color: 'var(--card-dark)' }}>
            <Microscope size={40} color={iconColorDark} />
            <h3 style={{ marginTop: '1.5rem' }}>Laboratuvar</h3>
            <p style={{ marginTop: '1rem', fontSize: '0.9rem' }}>
              Kendi laboratuvarımızda hızlı ve güvenilir tahlil sonuçları sunuyoruz.
            </p>
          </div>

          <div className="bento-card" style={{ background: 'var(--card-dark)', color: 'white', transform: 'translateY(3rem)' }}>
            <Heart size={40} color={iconColor} />
            <h3 style={{ marginTop: '1.5rem' }}>Diş Sağlığı</h3>
            <p style={{ marginTop: '1rem', fontSize: '0.9rem', opacity: 0.9 }}>
              Ağız ve diş sağlığı taramaları ile diş taşı temizliği hizmeti veriyoruz.
            </p>
          </div>

          <div className="bento-card" style={{ background: 'var(--card-tan)', color: 'white' }}>
            <Home size={40} color={iconColor} />
            <h3 style={{ marginTop: '1.5rem' }}>Pati Oteli</h3>
            <p style={{ marginTop: '1rem', fontSize: '0.9rem', opacity: 0.9 }}>
              Siz yokken dostlarınız bize emanet. 7/24 gözetim ve sevgi dolu bir ortam.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
