import React from 'react';
import { Mail, MessageCircle, ArrowUp, Share2 } from 'lucide-react';
import logoImg from '../../assets/LOGO - version principal.png';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="bg-surface-dark border-t border-surface-muted relative mt-20 text-ink-secondary">
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Columna de Marca */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src={logoImg} 
                alt="AlfaVital Logo" 
                className="h-10 w-auto object-contain" 
              />
              <span className="text-xl font-bold text-ink-primary tracking-tight">
                AlfaVital
              </span>
            </div>
            <p className="text-sm text-ink-secondary max-w-sm leading-relaxed">
              Consultorio especializado en fisioterapia y rehabilitación funcional con enfoque Nordic-Minimalist. Tu bienestar físico y recuperación en un espacio de paz y luz tenue.
            </p>
          </div>

          {/* Enlaces Rápidos */}
          <div>
            <h4 className="text-sm font-semibold text-ink-primary uppercase tracking-wider font-mono mb-4">
              Navegación
            </h4>
            <ul className="space-y-2.5 text-xs md:text-sm">
              <li>
                <a href="#hero" className="hover:text-ink-primary transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-ink-primary transition-colors">
                  ¿Quiénes Somos?
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-ink-primary transition-colors">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-ink-primary transition-colors">
                  ¿Por qué elegirnos?
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-ink-primary transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Contacto y Redes */}
          <div>
            <h4 className="text-sm font-semibold text-ink-primary uppercase tracking-wider font-mono mb-4">
              Contacto & Redes
            </h4>
            <div className="space-y-3">
              <a
                href="https://www.instagram.com/p/DZqN1INltsm/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-xs md:text-sm text-ink-secondary hover:text-ink-primary transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-surface-light border border-surface-muted flex items-center justify-center group-hover:border-focus-dark transition-colors">
                  <Share2 className="w-4 h-4 text-ink-primary" />
                </div>
                <span>Instagram</span>
              </a>

              <a
                href="https://wa.me/573102386802"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-xs md:text-sm text-ink-secondary hover:text-ink-primary transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-surface-light border border-surface-muted flex items-center justify-center group-hover:border-focus-dark transition-colors">
                  <MessageCircle className="w-4 h-4 text-ink-primary" />
                </div>
                <span>WhatsApp: 3102386802</span>
              </a>

              <a
                href="mailto:fisioalfavital@gmail.com"
                className="flex items-center gap-2.5 text-xs md:text-sm text-ink-secondary hover:text-ink-primary transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-surface-light border border-surface-muted flex items-center justify-center group-hover:border-focus-dark transition-colors">
                  <Mail className="w-4 h-4 text-ink-primary" />
                </div>
                <span>fisioalfavital@gmail.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Barra inferior y botón para volver arriba */}
        <div className="pt-8 border-t border-surface-muted/80 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-ink-muted">
          <p>© 2026 Holman AP · AlfaVital</p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3 py-2 bg-surface-light border border-surface-muted hover:border-focus-dark rounded-lg text-ink-primary transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
            aria-label="Volver arriba"
          >
            <span>Volver arriba</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
