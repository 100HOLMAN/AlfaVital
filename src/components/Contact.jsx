import React from 'react';
import { motion } from 'framer-motion';
import { 
  MessageCircle, 
  Share2, 
  Video, 
  ExternalLink, 
  Sparkles,
  PhoneCall,
  Mail,
  MapPin
} from 'lucide-react';

export default function Contact() {
  const contactChannels = [
    {
      id: 'whatsapp',
      title: 'WhatsApp Directo',
      subtitle: 'Atención personalizada e inmediata',
      detail: '+57 310 2386802',
      description: 'Agenda tu cita, resuelve dudas sobre tratamientos o solicita atención domiciliaria directamente por chat.',
      ctaText: 'Escribir a WhatsApp',
      href: 'https://wa.me/573102386802',
      icon: MessageCircle,
      badge: 'Atención Rápida',
      isPrimary: true
    },
    {
      id: 'instagram',
      title: 'Instagram Oficial',
      subtitle: 'Comunidad & Contenido de Salud',
      detail: '@fisioalfavital',
      description: 'Síguenos para descubrir consejos de postura, ejercicios preventivos y el día a día en nuestro consultorio.',
      ctaText: 'Ver Instagram',
      href: 'https://www.instagram.com/p/DZqN1INltsm/',
      icon: Share2,
      badge: 'Redes Sociales',
      isPrimary: false
    },
    {
      id: 'tiktok',
      title: 'TikTok AlfaVital',
      subtitle: 'Videos cortos & Rutinas',
      detail: '@alfavital_fisioterapia',
      description: 'Aprende con videos dinámicos sobre estiramientos, ergonomía de trabajo y mitos de la rehabilitación.',
      ctaText: 'Ir a TikTok',
      href: 'https://www.tiktok.com',
      icon: Video,
      badge: 'Contenido Dinámico',
      isPrimary: false
    }
  ];

  return (
    <section id="contact" className="py-16 md:py-24 relative overflow-hidden">
      {/* Resplandor de fondo */}
      <div className="absolute top-1/3 left-10 w-96 h-96 ambient-glow-warm pointer-events-none rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto px-4">
        {/* Encabezado */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-surface-dark border border-surface-muted rounded-full text-xs font-mono text-ink-secondary">
            <Sparkles className="w-3.5 h-3.5 text-focus-dark" />
            <span>CANALES DIRECTOS DE COMUNICACIÓN</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-ink-primary tracking-tight">
            Contáctanos
          </h2>
          <p className="text-sm md:text-base text-ink-secondary leading-relaxed">
            Síguenos en redes sociales para contenido de salud y bienestar o escríbenos directamente para agendar tu consulta.
          </p>
        </div>

        {/* Distribución de 3 columnas: 1 col en móvil, 2 col en tablet (md), 3 col en escritorio (lg) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {contactChannels.map((channel, index) => {
            const Icon = channel.icon;
            return (
              <motion.div
                key={channel.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`nordic-card p-6 flex flex-col justify-between group transition-all duration-300 ${
                  channel.isPrimary ? 'border-focus-dark/80 shadow-glow-focus bg-surface-light' : 'hover:border-focus-dark/60'
                }`}
              >
                <div>
                  {/* Ícono e Insignia */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-nordic bg-focus/40 border border-focus-dark/50 flex items-center justify-center text-ink-primary group-hover:scale-105 group-hover:bg-focus transition-all">
                      <Icon className="w-6 h-6 text-ink-primary" />
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 bg-surface-dark border border-surface-muted rounded-full text-ink-muted">
                      {channel.badge}
                    </span>
                  </div>

                  {/* Títulos del canal */}
                  <h3 className="text-lg font-semibold text-ink-primary mb-1">
                    {channel.title}
                  </h3>
                  <span className="block text-xs font-mono font-medium text-focus-dark mb-3">
                    {channel.detail}
                  </span>

                  {/* Descripción */}
                  <p className="text-xs md:text-sm text-ink-secondary leading-relaxed mb-6">
                    {channel.description}
                  </p>
                </div>

                {/* Botón de enlace CTA */}
                <div className="pt-4 border-t border-surface-muted/60">
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3 px-4 rounded-lg font-semibold text-xs transition-all flex items-center justify-center gap-2 group-hover:shadow-sm ${
                      channel.isPrimary
                        ? 'bg-focus text-ink-primary hover:bg-focus-dark border border-focus-dark/40'
                        : 'bg-surface-dark text-ink-primary border border-surface-muted hover:bg-focus-light hover:border-focus-dark/50'
                    }`}
                  >
                    <span>{channel.ctaText}</span>
                    <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Franja de información de contacto */}
        <div className="nordic-card p-6 md:p-8 bg-surface-dark/60 border border-surface-muted flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-xs md:text-sm text-ink-secondary">
            <div className="flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-focus-dark" />
              <span className="font-mono text-ink-primary font-medium">310 2386802</span>
            </div>
            <span className="hidden sm:inline text-surface-muted">|</span>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-focus-dark" />
              <span className="font-mono text-ink-primary font-medium">fisioalfavital@gmail.com</span>
            </div>
            <span className="hidden sm:inline text-surface-muted">|</span>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Carrera+104a+%2376-19+Bogot%C3%A1+Barrio+Garces+Navas"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-ink-primary transition-colors group"
              title="Abrir ubicación en Google Maps"
            >
              <MapPin className="w-4 h-4 text-focus-dark group-hover:scale-110 transition-transform flex-shrink-0" />
              <span className="hover:underline">Carrera 104a #76-19 Bogotá - Barrio Garces Navas</span>
            </a>
          </div>

          <span className="text-xs font-mono text-ink-muted">
            Respuesta promedio: &lt; 1 hora
          </span>
        </div>
      </div>
    </section>
  );
}
