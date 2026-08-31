/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#F8FAFC', // Fondo Principal fresco y clínico (Slate 50)
          light: '#FFFFFF',   // Tarjetas elevadas / Contenedores
          dark: '#F1F5F9',    // Secciones con ligero contraste (Slate 100)
          muted: '#E2E8F0',   // Bordes suaves y divisores (Slate 200)
        },
        ink: {
          primary: '#0F172A',   // Texto principal de alto contraste accesible (Slate 900)
          secondary: '#475569', // Texto secundario (Slate 600)
          muted: '#64748B',     // Texto deshabilitado / subtítulos tenues (Slate 500)
        },
        brand: {
          blue: '#1D61F2',      // Azul eléctrico principal (Agendar Cita)
          blueHover: '#1D4ED8',
          cyan: '#00A8B5',      // Cían/Turquesa clínico (Acento 'vivir.')
          cyanHover: '#008C97',
          navy: '#0F172A',      // Azul marino / Slate oscuro (Botón Ver Servicios)
          navyHover: '#1E293B',
        },
        focus: {
          DEFAULT: '#1D61F2', // Azul primario por defecto
          light: '#EFF6FF',   // Hovers y estados seleccionados
          dark: '#00A8B5',    // Bordes activos y acentos turquesa
        },
        glow: {
          cyan: 'rgba(0, 168, 181, 0.25)',
          blue: 'rgba(29, 97, 242, 0.25)',
        }
      },
      fontFamily: {
        sans: ['Sora', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'glow-cyan': '0 0 30px -5px rgba(0, 168, 181, 0.3)',
        'glow-blue': '0 0 30px -5px rgba(29, 97, 242, 0.3)',
        'glow-focus': '0 0 25px -5px rgba(29, 97, 242, 0.25)',
        'soft-elevation': '0 10px 30px -10px rgba(15, 23, 42, 0.05)',
      },
      borderRadius: {
        'nordic': '1.25rem', // 20px suave para esthetic Nordic Minimalist
      }
    },
  },
  plugins: [],
}
