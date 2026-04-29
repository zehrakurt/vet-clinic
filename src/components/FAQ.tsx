'use client';
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Kliniğiniz hangi saatlerde hizmet veriyor?",
      answer: "Kliniğimiz haftanın 7 günü 09:00 - 20:00 saatleri arasında rutin hizmet vermektedir. Acil durumlar için ise 7/24 nöbetçi veteriner hekimimiz bulunmaktadır."
    },
    {
      question: "Aşı takvimini nasıl takip edebilirim?",
      answer: "Dostunuzun ilk muayenesinde size özel bir aşı karnesi oluşturuyoruz. Ayrıca aşı tarihleri yaklaştığında size SMS ve e-posta yoluyla hatırlatmalar yapıyoruz."
    },
    {
      question: "Muayene için randevu almam zorunlu mu?",
      answer: "Acil durumlar dışında bekleme süresini en aza indirmek ve size en iyi hizmeti sunabilmek için randevu ile çalışıyoruz. Web sitemizden veya telefonla kolayca randevu alabilirsiniz."
    },
    {
      question: "Pati Oteli hizmetinizde nelere dikkat ediyorsunuz?",
      answer: "Otelimizde kalan dostlarımızın beslenme alışkanlıkları, rutin ilaç kullanımları ve sosyal yapıları dikkate alınarak kişiselleştirilmiş bir bakım programı uygulanır. Kamera sistemimizle 7/24 gözetim altındadırlar."
    },
    {
      question: "Evcil hayvanımı yurt dışına çıkaracağım, prosedürler nedir?",
      answer: "Yurt dışı çıkış işlemleri için mikroçip uygulaması, kuduz titrasyon testi ve uluslararası sağlık sertifikası gibi tüm resmi prosedürlerde size danışmanlık ve veterinerlik hizmeti sunuyoruz."
    }
  ];

  return (
    <section className="section-padding" style={{ background: 'var(--bg-main)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', color: 'var(--card-dark)', marginBottom: '1rem' }}>
            Sıkça Sorulan <span style={{ color: 'var(--card-tan)' }}>Sorular</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
            Aklınıza takılan soruların cevaplarını burada bulabilirsiniz. Başka bir sorunuz varsa bizimle iletişime geçmekten çekinmeyin.
          </p>
        </div>

        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqs.map((faq, i) => (
            <div 
              key={i} 
              style={{ 
                background: 'white', 
                borderRadius: 'var(--radius-md)', 
                boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
                overflow: 'hidden',
                transition: 'all 0.3s ease'
              }}
            >
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                style={{ 
                  width: '100%', 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  padding: '1.5rem 2rem',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  color: openIndex === i ? 'var(--card-tan)' : 'var(--card-dark)'
                }}
              >
                {faq.question}
                {openIndex === i ? <ChevronUp size={20} color="var(--card-tan)" /> : <ChevronDown size={20} color="var(--text-muted)" />}
              </button>
              
              <div style={{ 
                maxHeight: openIndex === i ? '200px' : '0', 
                overflow: 'hidden', 
                transition: 'max-height 0.4s ease',
                padding: openIndex === i ? '0 2rem 1.5rem 2rem' : '0 2rem',
                opacity: openIndex === i ? 1 : 0,
                color: 'var(--text-muted)',
                lineHeight: 1.6
              }}>
                <div style={{ borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '1rem' }}>
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
