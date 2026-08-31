import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar } from 'lucide-react';
import logoImg from '../../assets/LOGO - version principal.png';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: 'Inicio', href: '#hero' },
    { name: '¿Quiénes Somos?', href: '#about' },
    { name: 'Servicios', href: '#services' },
    { name: '¿Por qué elegirnos?', href: '#why-us' },
    { name: 'Reseñas', href: '#reviews' },
    { name: 'Contacto', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-surface-light/90 backdrop-blur-md border-b border-surface-muted/60 shadow-soft-elevation py-2.5'
          : 'bg-surface/90 backdrop-blur-sm border-b border-transparent py-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
        {/* Logotipo de la marca */}
        <a href="#hero" className="flex items-center gap-3 group">
          <img 
            src={logoImg} 
            alt="AlfaVital Logo" 
            className="h-10 md:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
          />
          <div className="flex flex-col">
            <span className="text-xl font-bold text-ink-primary tracking-tight font-sans">
              AlfaVital
            </span>
            <span className="text-[10px] font-mono text-ink-muted -mt-1 tracking-wider uppercase">
              Fisioterapia
            </span>
          </div>
        </a>

        {/* Navegación para escritorio */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-3 py-2 text-xs lg:text-sm font-medium text-ink-secondary hover:text-ink-primary hover:bg-focus-light/60 rounded-lg transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-3 px-4 py-2 text-xs font-semibold text-ink-primary bg-focus border border-focus-dark/40 rounded-lg hover:bg-focus-dark transition-all duration-200 shadow-sm flex items-center gap-2"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Agendar Cita</span>
          </a>
        </nav>

        {/* Botón de menú hamburguesa móvil */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-ink-primary hover:bg-surface-dark rounded-lg transition-colors focus:outline-none"
          aria-label="Abrir menú"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Menú desplegable para móviles */}
      {isOpen && (
        <div className="md:hidden bg-surface-light border-b border-surface-muted px-4 pt-3 pb-6 space-y-2 shadow-soft-elevation animate-in fade-in slide-in-from-top-4 duration-200">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2.5 text-sm font-medium text-ink-secondary hover:text-ink-primary hover:bg-focus-light rounded-lg transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="block w-full text-center mt-3 px-4 py-2.5 text-sm font-semibold text-ink-primary bg-focus border border-focus-dark/40 rounded-lg hover:bg-focus-dark transition-all"
          >
            Agendar Cita
          </a>
        </div>
      )}
    </header>
  );
}
