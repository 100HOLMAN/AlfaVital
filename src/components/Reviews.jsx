import React from 'react';
import { motion } from 'framer-motion';
import { 
  Star, 
  MessageSquare, 
  ExternalLink, 
  CheckCircle2, 
  Sparkles,
  Quote
} from 'lucide-react';

export default function Reviews() {
  const googleReviewUrl = "https://www.google.com/search?q=Alfavita+fisioterapia&sca_esv=ef077541c5552d65&sxsrf=APpeQntXDSp8aFJi5x3rJP3fAgVP55JFgA%3A1787931447101&ei=N6uRapveBceHwbkP8cidsQk&ved=0ahUKEwjb1aXW08OWAxXHQzABHXFkJ5YQ4dUDCBA&uact=5&oq=Alfavita+fisioterapia&gs_lp=Egxnd3Mtd2l6LXNlcnAiFUFsZmF2aXRhIGZpc2lvdGVyYXBpYTIFECEYoAEyBRAhGKABSLchUIgIWIAgcAF4AJABAJgB7AGgAf0RqgEFMC44LjW4AQPIAQD4AQGYAg2gAtoRwgIKEAAYRxjWBBiwA8ICDRAAGIAEGIoFGEMYsAPCAg4QABjkAhjWBBiwA9gBAcICFxAuGNwGGLgGGNoGGNgCGMgDGLAD2AEBwgIFEAAYgATCAgYQABgWGB7CAggQABiABBiiBMICBRAAGO8FmAMAiAYBkAYTugYGCAEQARgJkgcFMS42LjagB6EysgcFMC42Lja4B9QRwgcFMC42LjfIByyACAE&sclient=gws-wiz-serp#lrd=0x8e3f856ade8daaf9:0x540e0477f81b45d0,3,,,,";

  // Reseñas reales extraídas de la ficha de Google Business Profile (Fisioterapia Alfa Vital)
  const reviews = [
    {
      id: 1,
      author: 'Juan Camilo Osorio',
      avatarLetter: 'J',
      avatarBg: 'bg-emerald-700',
      date: 'Hace 2 semanas',
      rating: 5,
      comment: 'Excelente terapia, muy personalizada, muy dedicada. Logré salir de una lesión que tenia hace mas de 5 años, con muy pocas sesiones, pero un gran trabajo profesional. Terapias profundas con trabajo físico, masajes, electricidad, acupuntura. MUY Recomendada',
      verified: true,
      badge: 'Nuevo'
    },
    {
      id: 2,
      author: 'Anna S. Rosero P.',
      avatarLetter: 'A',
      avatarBg: 'bg-indigo-700',
      date: 'Hace 2 semanas',
      rating: 5,
      comment: 'Excelente Servicio!!! 20/10. Llegué a la Fisioterapeuta Andrea Alfonso con migrañas tensionales e intensos dolores en cuello y espalda causados por estrés, rectificación cervical y artrosis en la vertebra C7. Llevaba un año lidiando con dolor constante y en pocas sesiones me siento totalmente recuperada.',
      verified: true,
      badge: 'Nuevo'
    },
    {
      id: 3,
      author: 'Danna Valeria Delgado Estupiñán',
      avatarLetter: 'D',
      avatarBg: 'bg-amber-700',
      date: 'Hace 1 semana',
      rating: 5,
      comment: 'Llevo más de 1 año en terapia con Andrea y el proceso ha sido muy completo. Excelente acompañamiento y sobretodo una buena atención profesional. La recomiendo :)',
      verified: true,
      badge: 'Nuevo'
    }
  ];

  return (
    <section id="reviews" className="py-16 md:py-24 relative overflow-hidden bg-surface-dark border-y border-surface-muted/60">
      {/* Resplandor ambiental de fondo */}
      <div className="absolute top-1/2 right-10 w-96 h-96 ambient-glow-cool pointer-events-none rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto px-4">
        {/* Encabezado */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-surface-dark border border-surface-muted rounded-full text-xs font-mono text-ink-secondary">
            <Sparkles className="w-3.5 h-3.5 text-focus-dark" />
            <span>TESTIMONIOS & FICHA DE GOOGLE BUSINESS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-ink-primary tracking-tight">
            Lo que dicen nuestros pacientes
          </h2>
          <p className="text-sm md:text-base text-ink-secondary leading-relaxed">
            Opiniones reales de pacientes que han vivido la experiencia AlfaVital y han recuperado su bienestar físico.
          </p>

          {/* Barra de resumen de calificación */}
          <div className="inline-flex items-center justify-center gap-3 pt-2">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-xs font-mono font-semibold text-ink-primary">
              5.0 / 5.0 (7 opiniones en Google)
            </span>
          </div>
        </div>

        {/* Diseño de 3 columnas para el Widget: 1 col en móvil, 2 col en tablet (md), 3 col en escritorio (lg) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="nordic-card p-6 flex flex-col justify-between relative group hover:border-focus-dark/80 transition-all duration-300"
            >
              <div>
                {/* Encabezado de usuario */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full ${review.avatarBg} text-white font-bold flex items-center justify-center text-sm shadow-sm`}>
                      {review.avatarLetter}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-ink-primary flex items-center gap-1.5">
                        <span>{review.author}</span>
                        {review.verified && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" title="Verificado en Google" />
                        )}
                      </h4>
                      <span className="text-[11px] font-mono text-ink-muted">
                        {review.date}
                      </span>
                    </div>
                  </div>

                  {/* Insignia con ícono de Google */}
                  <div className="w-6 h-6 rounded-full bg-surface border border-surface-muted flex items-center justify-center text-[10px] font-bold text-ink-secondary" title="Ficha de Google">
                    G
                  </div>
                </div>

                {/* Estrellas de calificación */}
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Texto de la reseña */}
                <p className="text-xs md:text-sm text-ink-secondary leading-relaxed relative z-10">
                  "{review.comment}"
                </p>
              </div>

              {/* Pie de página de la tarjeta */}
              <div className="mt-6 pt-3 border-t border-surface-muted/50 flex items-center justify-between text-[11px] font-mono text-ink-muted">
                <span>Reseña de Google</span>
                <Quote className="w-4 h-4 text-surface-muted group-hover:text-focus-dark transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action Card: Invitación a Dejar Reseña */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="nordic-card p-8 md:p-12 relative overflow-hidden text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8 border border-focus-dark/40 shadow-soft-elevation bg-gradient-to-r from-surface-light via-surface to-surface-dark"
        >
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-focus/40 border border-focus-dark/40 rounded-full text-xs font-mono text-ink-primary">
              <MessageSquare className="w-3.5 h-3.5 text-ink-primary" />
              <span>TU OPINIÓN ES MUY IMPORTANTE</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-ink-primary tracking-tight">
              ¿Ya fuiste atendido en AlfaVital?
            </h3>
            <p className="text-sm md:text-base text-ink-secondary leading-relaxed">
              Ayuda a otras personas a encontrar una recuperación segura y profesional compartiendo tu experiencia en nuestra ficha oficial de Google.
            </p>
          </div>

          <div className="flex-shrink-0 w-full md:w-auto">
            <a
              href={googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto px-8 py-4 bg-focus text-ink-primary font-semibold text-sm rounded-lg hover:bg-focus-dark hover:shadow-glow-focus transition-all duration-300 flex items-center justify-center gap-2 group border border-focus-dark/60 shadow-sm"
            >
              <span>Dejar Reseña en Google</span>
              <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
