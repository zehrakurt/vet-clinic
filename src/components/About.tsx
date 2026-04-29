'use client';
import Image from 'next/image';
import { useEffect, useState, useRef } from 'react';

function useCounter(end: number, duration: number = 2000, startOnView: boolean = true) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let startTimestamp: number | null = null;
    let observer: IntersectionObserver | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);

      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));
      
      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      }
    };

    if (startOnView && ref.current) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            animationFrameId = window.requestAnimationFrame(step);
            if (observer) observer.disconnect();
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(ref.current);
    } else {
      animationFrameId = window.requestAnimationFrame(step);
    }

    return () => {
      if (observer) observer.disconnect();
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, [end, duration, startOnView]);

  return { count, ref };
}

export default function About() {
  const yearsCounter = useCounter(15, 2500);
  const petsCounter = useCounter(10, 2500);

  return (
    <section id="hakkımızda" className="section-padding" style={{ background: '#fdf8f4' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '5rem', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '3rem', color: 'var(--card-dark)', marginBottom: '1.5rem' }}>
              Dostlarınız İçin <br/> <span style={{ color: 'var(--card-tan)' }}>Sıcak Bir Yuva.</span>
            </h2>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-muted)', marginBottom: '2.5rem' }}>
              Patidostu olarak, her canlımızın en iyi tıbbi bakımı hak ettiğine inanıyoruz. Kliniğimiz, yılların tecrübesini sıcak ve sevgi dolu bir ortamla birleştirerek dostlarınızın kendilerini evlerinde hissetmelerini sağlar.
            </p>
            <div style={{ display: 'flex', gap: '3rem' }}>
              <div ref={yearsCounter.ref}>
                <h3 style={{ fontSize: '2.5rem', color: 'var(--card-tan)' }}>{yearsCounter.count}+</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Yıllık Deneyim</p>
              </div>
              <div ref={petsCounter.ref}>
                <h3 style={{ fontSize: '2.5rem', color: 'var(--card-tan)' }}>{petsCounter.count}k+</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Mutlu Pati</p>
              </div>
            </div>
          </div>
          
          <div style={{ position: 'relative', height: '500px', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
            <Image
              src="/images/care.png"
              alt="Hakkımızda"
              fill
              style={{ objectFit: 'cover' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
