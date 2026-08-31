# AlfaVital - Sitio Web de Fisioterapia & Rehabilitación

Sitio web oficial de **AlfaVital**, consultorio especializado en fisioterapia, manejo del dolor y rehabilitación funcional. Diseñado bajo una estética **Nórdico-Minimalista**, pagina enfocada en exhibir a potenciales pacientes todos los servicios ofrecidos por AlfaVital.

---

## 🚀 Tecnologías Utilizadas

- **Framework:** [React 18](https://react.dev/)
- **Empaquetador & Servidor:** [Vite](https://vitejs.dev/)
- **Estilos CSS:** [Tailwind CSS](https://tailwindcss.com/)
- **Animaciones:** [Framer Motion](https://www.framer.com/motion/)
- **Iconografía:** [Lucide React](https://lucide.dev/)

---

## 🏛️ Arquitectura del Proyecto

El proyecto sigue una estructura modular basada en componentes funcionales de React:

```text
src/
├── assets/             # Imágenes principales, logotipos y recursos gráficos
├── components/         # Componentes de secciones
│   ├── layout/         # Componentes de diseño global (Navbar, Footer)
│   ├── Hero.jsx        # Sección de inicio (2 columnas con CTA e imagen)
│   ├── About.jsx       # Sección "¿Quiénes Somos?" (Pilares informativos)
│   ├── Services.jsx    # Catálogo de servicios especializados
│   ├── ServiceDetail.jsx # Vista detallada de un servicio seleccionado
│   ├── PorQueElegirnos.jsx # Matriz de diferenciadores clave
│   ├── Resenas.jsx     # Ficha de Google Business con testimonios reales
│   └── Contacto.jsx    # Canales de comunicación directa y formulario
├── styles/             # Configuración y estilos globales (index.css)
├── App.jsx             # Contenedor principal y enrutamiento dinámico de servicios
└── main.jsx            # Punto de entrada de la aplicación
```

---

## ⚙️ Funcionamiento de la Aplicación

1. **Secciones Intercaladas:**
   - Para mejorar el contraste y legibilidad, las secciones alternan fondos claros (`bg-surface`) y oscuros (`bg-surface-dark`).
2. **Navegación Dinámica de Servicios:**
   - Al hacer clic en cualquier tarjeta de la sección **Servicios**, el estado global en `App.jsx` actualiza la vista hacia `ServiceDetail.jsx`, mostrando las fases del tratamiento, duración, modalidad y botones de contacto.
3. **Reseñas Integradas:**
   - La sección de reseñas refleja datos y opiniones extraídas de la ficha oficial de **Google Business (Fisioterapia Alfa Vital)**.
4. **Diseño Responsivo:**
   - Adaptado para dispositivos móviles, tablets y computadoras de escritorio.

---

## 🛠️ Instalación y Ejecución Local

1. **Clonar el repositorio:**
   ```bash
   git clone git@github.com:100HOLMAN/AlfaVital.git
   cd AlfaVital
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Ejecutar en modo de desarrollo:**
   ```bash
   npm run dev
   ```

4. **Compilar para producción:**
   ```bash
   npm run build
   ```

---

## 📄 Licencia y Créditos

Desarrollado por **Holman AP** para **AlfaVital Fisioterapia**. Todos los derechos reservados.
