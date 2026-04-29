import Image from 'next/image';

export default function Team() {
  const team = [
    {
      name: "Dr. Selin Yılmaz",
      role: "Baş Veteriner Hekim",
      image: "/images/team1_tr.png",
    },
    {
      name: "Dr. Kaan Demir",
      role: "Cerrahi Uzmanı",
      image: "/images/team2_tr.png",
    },
    {
      name: "Ayşe Çelik",
      role: "Profesyonel Bakım Uzmanı",
      image: "/images/team3_tr.png",
    }
  ];

  return (
    <section className="section-padding" style={{ background: '#fdf8f4' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', color: 'var(--card-dark)', marginBottom: '1rem' }}>
            Uzman <span style={{ color: 'var(--card-tan)' }}>Kadromuz</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
            Dostlarınızın sağlığı, işini tutkuyla yapan deneyimli veteriner hekimlerimize emanet.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem' }}>
          {team.map((member, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ 
                position: 'relative', 
                width: '100%', 
                paddingBottom: '100%', 
                borderRadius: '50%', 
                overflow: 'hidden', 
                marginBottom: '1.5rem',
                border: '10px solid white',
                boxShadow: '0 15px 35px rgba(0,0,0,0.05)',
                transition: 'transform 0.3s ease',
              }} className="team-img-container">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <h3 style={{ fontSize: '1.4rem', color: 'var(--card-dark)', marginBottom: '0.3rem' }}>{member.name}</h3>
              <p style={{ color: 'var(--card-tan)', fontWeight: 600 }}>{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
