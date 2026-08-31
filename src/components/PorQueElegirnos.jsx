import React from 'react';
import { motion } from 'framer-motion';
import { 
  UserCheck, 
  Clock, 
  Award, 
  Home, 
  Briefcase, 
  Activity, 
  Sparkles, 
  ArrowRight,
  Gift
} from 'lucide-react';

export default function PorQueElegirnos() {
  const features = [
    {
      icon: UserCheck,
      title: 'Atención 100% Personalizada',
      description: 'Evaluamos tu condición única sin fórmulas genéricas. Cada plan se adapta a tu ritmo biológico y objetivos personales.',
      badge: 'Tratamiento Exclusivo'
    },
    {
      icon: Clock,
      title: 'Flexibilidad de Horarios',
      description: 'Agenda tus sesiones según tu disponibilidad diaria. Nos adaptamos a tu ritmo de vida para no interrumpir tu rutina.',
      badge: 'Gestión de Tiempo'
    },
    {
      icon: Award,
      title: 'Calidad Humana y Científica',
      description: 'Procedimientos basados en evidencia médica actualizada, aplicados con la empatía y calidez que mereces en cada consulta.',
      badge: 'Evidencia Médica'
    },
    {
      icon: Home,
      title: 'Comodidad en tu Hogar',
      description: 'Si prefieres evitar desplazamientos, llevamos toda la atención profesional y camilla especializada directamente a tu residencia.',
      badge: 'Atención a Domicilio'
    },
    {
      icon: Briefcase,
      title: 'Equipos Profesionales',
      description: 'Utilizamos tecnología y herramientas terapéuticas de grado clínico para acelerar los procesos de analgesia y desinflamación.',
      badge: 'Tecnología Clínica'
    },
    {
      icon: Activity,
      title: 'Seguimiento Continuo',
      description: 'Monitoreamos tu evolución sesión tras sesión con ajustes dinámicos para garantizar resultados medibles y duraderos.',
      badge: 'Evolución Medible'
    }
  ];

  return (
    <section id="why-us" className="py-16 md:py-24 relative overflow-hidden">
      {/* Resplandor ambiental de fondo */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[450px] h-[450px] ambient-glow-warm pointer-events-none rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto px-4">
        {/* Encabezado */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-surface-dark border border-surface-muted rounded-full text-xs font-mono text-ink-secondary">
            <Sparkles className="w-3.5 h-3.5 text-focus-dark" />
            <span>LA DIFERENCIA ESTÁ EN LOS DETALLES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-ink-primary tracking-tight">
            ¿Por qué elegir AlfaVital?
          </h2>
          <p className="text-sm md:text-base text-ink-secondary leading-relaxed max-w-2xl mx-auto">
            Elegir a AlfaVital como tu fisioterapeuta significa elegir profesionalismo, calidez y resultados reales a través de procedimientos basados de forma informada y responsable.
          </p>
        </div>

        {/* Hilera de Razones con Íconos Grandes y Líneas Divisorias Elegantes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-8 lg:gap-0 mb-16 divide-y lg:divide-y-0 lg:divide-x divide-surface-muted/70">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="flex flex-col items-center text-center px-4 pt-6 lg:pt-0 space-y-4"
              >
                {/* Ícono grande y limpio */}
                <div className="p-3.5 rounded-2xl bg-focus/25 border border-focus-dark/30 text-ink-primary mb-1">
                  <Icon className="w-9 h-9 stroke-[1.6] text-ink-primary" />
                </div>

                {/* Título centrado */}
                <h3 className="text-base font-semibold text-ink-primary leading-tight px-1">
                  {feature.title}
                </h3>

                {/* Descripción concisa */}
                <p className="text-xs text-ink-secondary leading-relaxed max-w-xs">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Banner comercial de llamada a la acción */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="nordic-card p-8 md:p-12 relative overflow-hidden bg-gradient-to-br from-surface-light via-surface to-surface-dark border border-focus-dark/40 shadow-soft-elevation text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8"
        >
          {/* Resplandor sutil dentro del banner */}
          <div className="absolute -top-20 -right-20 w-64 h-64 ambient-glow-cool pointer-events-none rounded-full blur-2xl -z-0" />

          <div className="space-y-3 max-w-xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-focus/40 border border-focus-dark/40 rounded-full text-xs font-mono text-ink-primary">
              <Gift className="w-3.5 h-3.5 text-ink-primary" />
              <span>OFERTA COMERCIAL DE BIENVENIDA</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-ink-primary tracking-tight">
              ¿Listo para empezar tu recuperación?
            </h3>
            <p className="text-sm md:text-base text-ink-secondary leading-relaxed">
              Agenda tu primera valoración gratuita hoy mismo y da el primer paso hacia una vida sin dolor.
            </p>
          </div>

          <div className="relative z-10 flex-shrink-0 w-full md:w-auto">
            <a
              href="#contact"
              className="w-full md:w-auto px-8 py-4 bg-focus text-ink-primary font-semibold text-sm rounded-lg hover:bg-focus-dark hover:shadow-glow-focus transition-all duration-300 flex items-center justify-center gap-2 group border border-focus-dark/60"
            >
              <span>Contáctanos</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
