import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck, Award, HeartHandshake, Sparkles, Target, Compass } from 'lucide-react';

export default function About() {
  const cards = [
    {
      icon: UserCheck,
      title: 'Enfoque Profesional & Humano',
      description: 'Cada paciente requiere una escucha atenta y un plan de tratamiento adaptado a su ritmo biológico, priorizando la ergonomía y la calidez en cada sesión.',
      badge: 'Atención 1 a 1'
    },
    {
      icon: Target,
      title: 'Evaluación Biomecánica Precisa',
      description: 'Analizamos las causas raíz de la disfunción muscular y articular mediante pruebas de movilidad, balance muscular y alineación postural.',
      badge: 'Diagnóstico Clínico'
    },
    {
      icon: HeartHandshake,
      title: 'Acompañamiento Continuo',
      description: 'Seguimiento cercano en consultorio o en la comodidad de tu domicilio, asegurando la correcta ejecución de ejercicios terapéuticos.',
      badge: 'Atención Flexible'
    }
  ];

  return (
    <section id="about" className="py-16 md:py-24 relative overflow-hidden">
      {/* Contenedor de fondo con textura/puntos sutiles */}
      <div className="absolute inset-0 bg-[radial-gradient(#EBE3D5_1px,transparent_1px)] [background-size:24px_24px] opacity-40 -z-10 rounded-nordic" />

      <div className="max-w-6xl mx-auto px-4">
        {/* Encabezado */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-dark border border-surface-muted rounded-full text-xs font-mono text-ink-secondary">
            <Compass className="w-3.5 h-3.5 text-focus-dark" />
            <span>¿QUIÉNES SOMOS?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-ink-primary tracking-tight">
            Pasión por la Rehabilitación Terapéutica
          </h2>
          <p className="text-sm md:text-base text-ink-secondary leading-relaxed">
            En AlfaVital combinamos ciencia biomecánica, calidez humana y una atmósfera escandinava orientada a tu bienestar y rápida recuperación.
          </p>
        </div>

        {/* Pilares Informativos en layout plano sin tarjetas interactivos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 pt-4">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="flex flex-col space-y-4 text-left border-l-2 border-focus-dark/30 pl-5 py-1"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-focus/30 border border-focus-dark/40 flex items-center justify-center text-ink-primary flex-shrink-0">
                    <Icon className="w-5 h-5 text-ink-primary" />
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 bg-surface-dark border border-surface-muted rounded-full text-ink-muted">
                    {card.badge}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-ink-primary">
                  {card.title}
                </h3>

                <p className="text-xs md:text-sm text-ink-secondary leading-relaxed">
                  {card.description}
                </p>

                <div className="pt-2 flex items-center gap-2 text-[11px] font-mono text-ink-muted">
                  <Sparkles className="w-3.5 h-3.5 text-focus-dark" />
                  <span>Estándar AlfaVital</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
