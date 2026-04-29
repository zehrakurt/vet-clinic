'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navLinks = ['Ana Sayfa', 'Hizmetler', 'Hakkımızda', 'İletişim'];

  return (
    <nav style={{
      position: 'absolute',
      top: 0,
      width: '100%',
      zIndex: 1000,
      padding: '2rem 0'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        padding: '0.8rem 2rem',
        borderRadius: '100px',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        position: 'relative'
      }}>
        {/* Logo */}
        <Link href="/" style={{
          fontSize: '1.2rem',
          fontWeight: 700,
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          textDecoration: 'none'
        }}>
          🐾 Patidostu
        </Link>

        {/* Desktop Nav */}
        <div className="nav-desktop" style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          {navLinks.map((item) => (
            <Link key={item} href={`#${item.toLowerCase()}`} style={{
              fontSize: '0.9rem',
              fontWeight: 500,
              color: 'white',
              opacity: 0.9,
              textDecoration: 'none'
            }}>
              {item}
            </Link>
          ))}
          <Link href="#iletişim" className="btn-pill" style={{ background: 'white', color: 'var(--card-dark)', textDecoration: 'none' }}>
            Randevu Al
          </Link>
        </div>

        {/* Hamburger Button */}
        <button
          className="nav-hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            display: 'none',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0.5rem'
          }}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="container" style={{ marginTop: '1rem' }}>
          <div style={{
            background: 'rgba(78, 52, 46, 0.97)',
            backdropFilter: 'blur(20px)',
            borderRadius: '24px',
            padding: '2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.2rem',
            border: '1px solid rgba(255,255,255,0.15)'
          }}>
            {navLinks.map((item) => (
              <Link key={item} href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                style={{
                  fontSize: '1.1rem',
                  fontWeight: 500,
                  color: 'white',
                  textDecoration: 'none',
                  padding: '0.6rem 0',
                  borderBottom: '1px solid rgba(255,255,255,0.08)'
                }}>
                {item}
              </Link>
            ))}
            <Link href="#iletişim" className="btn-pill"
              onClick={() => setMenuOpen(false)}
              style={{ background: 'var(--accent)', color: 'var(--card-dark)', textDecoration: 'none', textAlign: 'center', marginTop: '0.5rem' }}>
              Randevu Al
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
