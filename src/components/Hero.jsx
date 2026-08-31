import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, ShieldCheck, Home, Clock, CheckCircle2 } from 'lucide-react';
import heroImg from '../assets/hero-img.jpg';

export default function Hero() {
  return (
    <section id="hero" className="relative bg-surface-dark border-b border-surface-muted/60 pt-12 pb-20 md:pt-16 md:pb-28 overflow-hidden">
      {/* Luces de fondo ambientales */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] ambient-glow-warm pointer-events-none rounded-full blur-3xl -z-10" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] ambient-glow-cool pointer-events-none rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Columna izquierda: Información y contenido */}
          <div className="lg:col-span-7 space-y-8 text-left">
            {/* Insignia de disponibilidad */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-surface-light border border-surface-muted shadow-sm"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
              </span>
              <span className="text-xs font-mono font-medium text-ink-primary">
                Disponibilidad según agenda · Atención en consultorio y a domicilio
              </span>
            </motion.div>

            {/* Título H1 con eslogan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
              className="space-y-4"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-ink-primary tracking-tight leading-[1.15]">
                Volver al movimiento, <br />
                <span className="bg-gradient-to-r from-brand-blue via-brand-cyan to-brand-navy bg-clip-text text-transparent">
                  volver a vivir.
                </span>
              </h1>

              <p className="text-lg md:text-xl text-ink-secondary max-w-xl font-sans font-normal leading-relaxed">
                Fisioterapeuta especializada en rehabilitación integral. Tratamientos personalizados diseñados para restaurar tu movilidad, aliviar el dolor y optimizar tu calidad de vida.
              </p>
            </motion.div>

            {/* Botones de llamada a la acción (CTA) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <a
                href="#services"
                className="px-7 py-3.5 bg-brand-blue text-white font-semibold text-sm rounded-xl hover:bg-brand-blueHover hover:shadow-glow-blue transition-all duration-300 flex items-center justify-center gap-2 group shadow-md"
              >
                <span>Ver Servicios</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </a>

              <a
                href="#contact"
                className="px-7 py-3.5 bg-surface-light border border-surface-muted text-ink-primary font-semibold text-sm rounded-xl hover:bg-surface-dark hover:border-brand-blue/30 transition-all duration-300 flex items-center justify-center gap-2 shadow-soft-elevation"
              >
                <Calendar className="w-4 h-4 text-ink-secondary" />
                <span>Contactarme</span>
              </a>
            </motion.div>

            {/* Lista limpia de características (Sin tarjetas) */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-surface-muted/80"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-brand-blue/10 text-brand-blue flex-shrink-0">
                  <Home className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-ink-primary">Atención Versátil</h4>
                  <p className="text-[11px] text-ink-muted">Consultorio & a domicilio</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-brand-cyan/10 text-brand-cyan flex-shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-ink-primary">Enfoque Integral</h4>
                  <p className="text-[11px] text-ink-muted">Rehabilitación especializada</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-brand-blue/10 text-brand-blue flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-ink-primary">Horarios Flexibles</h4>
                  <p className="text-[11px] text-ink-muted">Según agenda previa</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Columna derecha: Imagen principal con marco de estilo nórdico */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Forma de fondo decorativa suave */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-brand-blue/20 via-brand-cyan/20 to-transparent blur-xl opacity-70" />
              
              <div className="relative rounded-2xl overflow-hidden border border-surface-muted shadow-2xl bg-surface-light">
                <img
                  src={heroImg}
                  alt="Instalaciones AlfaVital Fisioterapia"
                  className="w-full h-[400px] lg:h-[480px] object-cover object-center transform hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Etiqueta flotante de destacamiento */}
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-surface-light/90 backdrop-blur-md border border-surface-muted shadow-lg flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-cyan flex-shrink-0" />
                  <span className="text-xs font-medium text-ink-primary">
                    Pacientes satisfechos con resultados reales
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

