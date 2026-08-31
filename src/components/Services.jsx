import React from 'react';
import { motion } from 'framer-motion';
import { 
  Activity, 
  Bone, 
  HeartPulse, 
  Sparkles, 
  Flame, 
  Stethoscope, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  CheckCircle2 
} from 'lucide-react';

export const servicesData = [
  {
    id: 'PageManejoDolor',
    title: 'Manejo de Dolor Agudo y Crónico',
    shortDesc: 'Evaluación y tratamiento integral del dolor, desde lesiones recientes hasta condiciones crónicas.',
    icon: Flame,
    category: 'Especializada',
    benefits: [
      'Alivio de lumbalgias y cervicalgias',
      'Terapia manual de liberación miofascial',
      'Desinflamación y analgesia física',
      'Reeducación postural personalizada'
    ],
    fullDetail: {
      subtitle: 'Tratamiento focalizado para recuperar tu calidad de vida sin molestias.',
      intro: 'El dolor agudo y crónico limita tu día a día. Nuestro programa combina agentes físicos, terapia manual avanzada y ejercicio terapéutico controlado para desactivar los puntos gatillo y rehabilitar el tejido afectado.',
      process: [
        { step: '01', title: 'Valoración Dolorosa', desc: 'Mapeo de zonas de dolor y test de movilidad articular.' },
        { step: '02', title: 'Analgesia Inmediata', desc: 'Aplicación de agentes físicos y terapia manual desinflamatoria.' },
        { step: '03', title: 'Rehabilitación Activa', desc: 'Ejercicios graduales para fortalecer la musculatura estabilizadora.' }
      ],
      duration: '45 - 60 min por sesión',
      modality: 'Consultorio y Domicilio'
    }
  },
  {
    id: 'PageFisioterapiaTraumatologica',
    title: 'Fisioterapia Traumatológica',
    shortDesc: 'Recuperación de lesiones musculoesqueléticas: fracturas, esguinces, luxaciones y lesiones deportivas.',
    icon: Bone,
    category: 'Rehabilitación',
    benefits: [
      'Rehabilitación post-esguinces y luxaciones',
      'Recuperación de movilidad tras inmovilización',
      'Tratamiento de roturas fibrilares y tendinitis',
      'Protocolos de retorno deportivo seguro'
    ],
    fullDetail: {
      subtitle: 'Restauración estructural tras traumatismos musculoesqueléticos.',
      intro: 'Diseñado para acelerar la consolidación y funcionalidad de tejidos tras traumatismos, esguinces o fracturas. Aplicamos técnicas dinámicas para prevenir rigidez y atrofia muscular.',
      process: [
        { step: '01', title: 'Diagnóstico Funcional', desc: 'Evaluación de rangos de movimiento y tono muscular post-trauma.' },
        { step: '02', title: 'Movilización Asistida', desc: 'Terapia manual no invasiva para prevenir adherencias.' },
        { step: '03', title: 'Readaptación', desc: 'Reintegración progresiva a la carga de trabajo diaria o deportiva.' }
      ],
      duration: '60 min por sesión',
      modality: 'Consultorio y Domicilio'
    }
  },
  {
    id: 'PageRehabilitacionPostoperatoria',
    title: 'Rehabilitación Postoperatoria',
    shortDesc: 'Acompañamiento especializado tras cirugías ortopédicas o plásticas para una óptima cicatrización y movimiento.',
    icon: HeartPulse,
    category: 'Post-Cirugía',
    benefits: [
      'Control de edema e inflamación postquirúrgica',
      'Tratamiento de cicatrices para evitar adherencias',
      'Recuperación progresiva del rango articular',
      'Protocolos específicos según indicación médica'
    ],
    fullDetail: {
      subtitle: 'Recuperación guiada y segura tras intervenciones quirúrgicas.',
      intro: 'Un acompañamiento quirúrgico adecuado marca la diferencia en los resultados finales. Manejamos drenaje, cicatrización y fortalecimiento respetando los tiempos biológicos del tejido.',
      process: [
        { step: '01', title: 'Revisión Quirúrgica', desc: 'Análisis de informe médico e inspección de incisiones.' },
        { step: '02', title: 'Manejo de Edema', desc: 'Técnicas suaves de desinflamación y movilización precoz.' },
        { step: '03', title: 'Fortalecimiento', desc: 'Ejercicios isotónicos e isométricos progresivos.' }
      ],
      duration: '50 - 60 min por sesión',
      modality: 'Consultorio y Domicilio'
    }
  },
  {
    id: 'PageFisioterapiaGeriatrica',
    title: 'Fisioterapia Geriátrica & Adulto Mayor',
    shortDesc: 'Preservación de la autonomía, equilibrio y fuerza en adultos mayores para prevenir caídas.',
    icon: Stethoscope,
    category: 'Bienestar & Autonomía',
    benefits: [
      'Entrenamiento de equilibrio y prevención de caídas',
      'Mantenimiento de autonomía en actividades diarias',
      'Tratamiento de artrosis, osteoporosis y rigidez',
      'Estimulación motora con calidez y paciencia'
    ],
    fullDetail: {
      subtitle: 'Vitalidad, movimiento seguro y calidad de vida para nuestros adultos mayores.',
      intro: 'Programa enfocado en mantener la independencia funcional, la flexibilidad y la estabilidad en el adulto mayor, adaptado al ritmo y condición física de cada paciente.',
      process: [
        { step: '01', title: 'Test de Equilibrio', desc: 'Evaluación del riesgo de caídas y patrón de marcha.' },
        { step: '02', title: 'Ejercicios de Propiocepción', desc: 'Rutinas sencillas y seguras para ganar estabilidad.' },
        { step: '03', title: 'Acondicionamiento', desc: 'Mantenimiento de la masa muscular útil y amplitud articular.' }
      ],
      duration: '45 - 60 min por sesión',
      modality: 'Consultorio y Domicilio (Recomendado)'
    }
  },
  {
    id: 'PageRehabilitacionNeurologica',
    title: 'Rehabilitación Neuro-Funcional',
    shortDesc: 'Reeducación de patrones de movimiento en secuelas neurológicas (ACV, Parálisis, Parkinson).',
    icon: Activity,
    category: 'Especializada',
    benefits: [
      'Estimulación de la neuroplasticidad motoras',
      'Reeducación de la marcha y control postural',
      'Mejora de la coordinación y tono muscular',
      'Estrategias para la vida cotidiana'
    ],
    fullDetail: {
      subtitle: 'Reeducación neuromotora focalizada en recuperar la funcionalidad.',
      intro: 'Tratamiento diseñado para estimular conexiones neuronales y patrones motores perdidos o alterados por condiciones neurológicas, mejorando el control corporal.',
      process: [
        { step: '01', title: 'Evaluación Neuromotora', desc: 'Examen de reflejos, tono muscular y coordinación.' },
        { step: '02', title: 'Facilitación Neuromuscular', desc: 'Técnicas específicas para activar patrones correctos.' },
        { step: '03', title: 'Marcha y Postura', desc: 'Práctica guiada para desplazamientos seguros.' }
      ],
      duration: '60 min por sesión',
      modality: 'Consultorio y Domicilio'
    }
  },
  {
    id: 'PagePrevencionDeportiva',
    title: 'Prevención & Masaje Terapéutico',
    shortDesc: 'Optimización biomecánica, descarga muscular y masaje terapéutico para prevenir lesiones.',
    icon: Sparkles,
    category: 'Prevención',
    benefits: [
      'Descarga muscular profunda post-entrenamiento',
      'Corrección de desbalances biomecánicos',
      'Técnicas de estiramiento asistido',
      'Reducción del estrés corporal acumulado'
    ],
    fullDetail: {
      subtitle: 'Mantiene tu cuerpo en su punto óptimo y libre de tensiones.',
      intro: 'Ideal para deportistas y personas con alta carga de estrés físico o laboral. Ayuda a liberar contracturas profundas y prevenir la aparición de fatiga y lesiones.',
      process: [
        { step: '01', title: 'Detección de Tensiones', desc: 'Palpación y análisis de cadenas musculares sobrecargadas.' },
        { step: '02', title: 'Masaje Terapéutico', desc: 'Técnicas de tejido profundo y estiramientos combinados.' },
        { step: '03', title: 'Recomendaciones', desc: 'Pautas de ergonomía y autocuidado para el día a día.' }
      ],
      duration: '50 min por sesión',
      modality: 'Consultorio y Domicilio'
    }
  }
];

export default function Services({ onSelectService }) {
  return (
    <section id="services" className="py-16 md:py-24 relative bg-surface-dark border-y border-surface-muted/60">
      {/* Resplandor de fondo */}
      <div className="absolute top-1/2 left-0 w-80 h-80 ambient-glow-cool pointer-events-none rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto px-4">
        {/* Encabezado */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-dark border border-surface-muted rounded-full text-xs font-mono text-ink-secondary">
            <Sparkles className="w-3.5 h-3.5 text-focus-dark" />
            <span>NUESTROS SERVICIOS ESPECIALIZADOS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-ink-primary tracking-tight">
            Cuidado Terapéutico Personalizado
          </h2>
          <p className="text-sm md:text-base text-ink-secondary leading-relaxed">
            Selecciona un servicio para explorar en detalle el procedimiento, duración y metodología de tratamiento.
          </p>
        </div>

        {/* Cuadrícula adaptable: 1 col en móvil, 2 col en tablet (md), 3 col en escritorio (lg) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="nordic-card p-6 flex flex-col justify-between group hover:border-focus-dark/80 transition-all duration-300 cursor-pointer"
                onClick={() => onSelectService(service)}
              >
                <div>
                  {/* Ícono y Categoría */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-nordic bg-focus/40 border border-focus-dark/50 flex items-center justify-center text-ink-primary group-hover:scale-105 group-hover:bg-focus transition-all">
                      <Icon className="w-6 h-6 text-ink-primary" />
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 bg-surface-dark border border-surface-muted rounded-full text-ink-muted">
                      {service.category}
                    </span>
                  </div>

                  {/* Título */}
                  <h3 className="text-lg font-semibold text-ink-primary mb-2 group-hover:text-ink-primary transition-colors">
                    {service.title}
                  </h3>

                  {/* Descripción corta */}
                  <p className="text-xs md:text-sm text-ink-secondary leading-relaxed mb-6">
                    {service.shortDesc}
                  </p>

                  {/* Lista de beneficios clave */}
                  <ul className="space-y-2 mb-6 border-t border-surface-muted/60 pt-4">
                    {service.benefits.slice(0, 3).map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-ink-secondary">
                        <CheckCircle2 className="w-3.5 h-3.5 text-focus-dark flex-shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Enlace de acción de la tarjeta */}
                <div className="pt-4 border-t border-surface-muted/40 flex items-center justify-between text-xs font-semibold text-ink-primary group-hover:text-ink-primary">
                  <span>Ver Procedimiento</span>
                  <div className="w-7 h-7 rounded-full bg-surface-dark group-hover:bg-focus border border-surface-muted group-hover:border-focus-dark flex items-center justify-center transition-all">
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
