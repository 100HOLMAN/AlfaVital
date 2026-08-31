import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  MapPin, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles,
  MessageCircle
} from 'lucide-react';

export default function ServiceDetail({ service, onBack }) {
  if (!service) return null;

  const Icon = service.icon;
  const { fullDetail } = service;

  return (
    <motion.section 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="py-12 md:py-20 relative"
    >
      {/* Botón para regresar */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-xs font-semibold text-ink-primary bg-surface-light border border-surface-muted rounded-lg hover:bg-surface-dark hover:border-focus-dark transition-all shadow-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Volver a Servicios</span>
      </button>

      <div className="nordic-card p-6 md:p-12 relative overflow-hidden">
        {/* Resplandor de ambiente */}
        <div className="absolute -top-10 -right-10 w-72 h-72 ambient-glow-warm pointer-events-none rounded-full blur-2xl -z-0" />

        <div className="relative z-10 max-w-4xl">
          {/* Encabezado con etiqueta e ícono */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-nordic bg-focus/50 border border-focus-dark flex items-center justify-center text-ink-primary">
                <Icon className="w-7 h-7 text-ink-primary" />
              </div>
              <div>
                <span className="text-xs font-mono px-3 py-1 bg-surface-dark border border-surface-muted rounded-full text-ink-muted">
                  {service.category}
                </span>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-ink-primary mt-1 tracking-tight">
                  {service.title}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs text-ink-muted bg-surface/80 px-4 py-2 rounded-lg border border-surface-muted">
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-focus-dark" />
                <span>{fullDetail.duration}</span>
              </div>
              <span>·</span>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-focus-dark" />
                <span>{fullDetail.modality}</span>
              </div>
            </div>
          </div>

          {/* Subtítulo e Introducción */}
          <p className="text-base sm:text-lg font-medium text-ink-primary mb-3">
            {fullDetail.subtitle}
          </p>
          <p className="text-sm md:text-base text-ink-secondary leading-relaxed mb-8">
            {fullDetail.intro}
          </p>

          {/* Etapas del proceso */}
          <div className="mb-10">
            <h3 className="text-lg font-semibold text-ink-primary mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-focus-dark" />
              <span>Procedimiento & Fases del Tratamiento</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {fullDetail.process.map((p, index) => (
                <div 
                  key={index}
                  className="p-5 bg-surface rounded-nordic border border-surface-muted flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-mono font-bold text-focus-dark mb-2 block">
                      FASE {p.step}
                    </span>
                    <h4 className="text-sm font-semibold text-ink-primary mb-1">
                      {p.title}
                    </h4>
                    <p className="text-xs text-ink-secondary leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sección de beneficios */}
          <div className="mb-10 bg-surface-dark/60 p-6 rounded-nordic border border-surface-muted">
            <h3 className="text-base font-semibold text-ink-primary mb-3 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-ink-primary" />
              <span>Beneficios Principales</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.benefits.map((b, i) => (
                <div key={i} className="flex items-start gap-2 text-xs md:text-sm text-ink-secondary">
                  <CheckCircle2 className="w-4 h-4 text-focus-dark flex-shrink-0 mt-0.5" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Llamadas a la acción (CTA) */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-surface-muted/60">
            <a
              href="https://wa.me/573102386802"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3 bg-focus text-ink-primary font-semibold text-sm rounded-lg hover:bg-focus-dark transition-all duration-200 shadow-sm flex items-center justify-center gap-2 border border-focus-dark/40"
            >
              <MessageCircle className="w-4 h-4 text-ink-primary" />
              <span>Consultar por WhatsApp</span>
            </a>
            <a
              href="#contact"
              onClick={onBack}
              className="w-full sm:w-auto px-6 py-3 bg-surface-light border border-surface-muted text-ink-primary font-semibold text-sm rounded-lg hover:bg-surface-dark transition-all flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4 text-ink-secondary" />
              <span>Agendar en Formulario</span>
            </a>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
