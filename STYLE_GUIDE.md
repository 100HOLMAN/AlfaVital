# 🎨 Guía de Estilos Visuales: AlfaVital Fisioterapia

## 1. Concepto Visual & Filosofía de Diseño
- **Temática:** **Nordic-Minimalist con acentos de luces tenues**. Se busca transmitir calma, salud holística, sobriedad escandinava y precisión clínica.
- **Atmósfera:** Texturas táctiles cálidas combinadas con acentos celestes bio-clínicos y resplandores sutiles (ambient glow).

---

## 2. Paleta de Colores Semántica (Hex & Design Tokens)

### 2.1 Superficies y Fondos (`surface`)
- **`surface` (DEFAULT):** `#FBF7EF` — Cálido y táctil. Usado en el fondo principal (`bg-surface`).
- **`surface-light`:** `#FFFFFF` — Blanco puro para tarjetas elevadas, modales y tarjetas táctiles (`bg-surface-light`).
- **`surface-dark`:** `#F3EDE2` — Tonalidad arena clara para diferenciar secciones alternas o contenedores secundarios (`bg-surface-dark`).
- **`surface-muted`:** `#EBE3D5` — Tono para bordes suaves, separadores horizontales y divisores (`border-surface-muted`).

### 2.2 Colores de Texto (`ink`)
- **`ink-primary`:** `#1B242A` — Carbón nórdico profundo. Proporciona alto contraste accesible para lectura fluida (`text-ink-primary`).
- **`ink-secondary`:** `#4A5560` — Gris pizarra neutro para párrafos y descripciones (`text-ink-secondary`).
- **`ink-muted`:** `#7E8B95` — Gris tenue para metadatos, captions, iconos secundarios y pies de página (`text-ink-muted`).

### 2.3 Color Secundario y Acento Clínico (`focus`)
- **`focus` (DEFAULT):** `#D7E2EE` — Azul celeste refrescante y enfocado. Usado para badges, resaltados y acentos clínicos (`bg-focus`).
- **`focus-light`:** `#EDF3F8` — Tono tenue para hovers de botones y estados seleccionados (`bg-focus-light`).
- **`focus-dark`:** `#B0C4D8` — Tono azul/grisáceo para bordes activos, iconos o focus rings (`border-focus-dark`).

### 2.4 Resplandores Ambientales (`glow`)
- **`glow-warm`:** `rgba(235, 172, 112, 0.35)` — Luz tenue ámbar cálida (refleja la calidez del toque terapéutico).
- **`glow-teal`:** `rgba(163, 203, 200, 0.30)` — Luz tenue menta/salud.
- **`glow-blue`:** `rgba(215, 226, 238, 0.50)` — Halo azul refrescante.

---

## 3. Tipografía

| Uso | Tipografía | Clases de Tailwind | Ejemplo / Aplicación |
| :--- | :--- | :--- | :--- |
| **Principal / Titulares / Cuerpo** | `Sora` | `font-sans` | Títulos `h1`-`h6`, párrafos, botones |
| **Técnica / Metadatos / Badges** | `JetBrains Mono` | `font-mono` | Horarios, códigos de servicio, etiquetas |

- **Importación de Fuentes:** Cargadas dinámicamente desde Google Fonts en `src/styles/index.css`.

---

## 4. Bordes, Sombras y Elevación Visual

- **Radio de Bordes Nórdico (`rounded-nordic`):** `1.25rem` (20px). Utilizado en tarjetas e imágenes principales para transmitir elegancia orgánicamente suavizada.
- **Bordes estándar:** `rounded-lg` (8px) para botones pequeños, inputs y badges.
- **Sombras Semánticas:**
  - `shadow-soft-elevation`: `0 10px 30px -10px rgba(27, 36, 42, 0.05)`
  - `shadow-glow-warm`: `0 0 30px -5px rgba(235, 172, 112, 0.25)`
  - `shadow-glow-focus`: `0 0 30px -5px rgba(215, 226, 238, 0.45)`

---

## 5. Reglas de Componentes & Clases Prediseñadas

### 5.1 Tarjeta Nórdica con Efecto Cristal (`.nordic-card`)
```html
<div class="nordic-card p-6">
  <h3 class="text-lg font-semibold text-ink-primary">Título del Servicio</h3>
  <p class="text-ink-secondary text-sm">Descripción del tratamiento...</p>
</div>
```

### 5.2 Botones de Acción (CTAs)
- **Botón Primario (Enfocado):**
  ```html
  <button class="px-6 py-3 bg-focus text-ink-primary font-medium rounded-lg hover:bg-focus-dark transition-all duration-200 shadow-sm">
    Reservar Cita
  </button>
  ```
- **Botón Secundario (Outlined):**
  ```html
  <button class="px-6 py-3 border border-surface-muted text-ink-primary font-medium rounded-lg hover:bg-surface-dark transition-all duration-200">
    Ver Especialidades
  </button>
  ```

### 5.3 Fondos con Luces Tenues (Ambient Glows)
- **Luz Cálida:** `.ambient-glow-warm`
- **Luz Refrescante:** `.ambient-glow-cool`

---

## 6. Estructura de Directorios del Proyecto (`src/`)

```
src/
├── assets/         # Imágenes, vectores e iconos estáticos
├── components/     # Componentes React reutilizables
│   ├── layout/     # Componentes de estructura (Navbar, Footer, Container)
│   └── ui/         # Atómicos (Buttons, Cards, Badges, Modals)
├── styles/         # CSS Global y tokens de Tailwind
│   └── index.css   # Definición de capas base y tipografías
├── App.jsx         # Componente principal de vista/demo
└── main.jsx        # Punto de entrada React 18
```

---

> ⚠️ **REGLA OBLIGATORIA PARA FUTUROS PROMPTS:** Todos los componentes visuales desarrollados en pasos posteriores **deben** consumir estrictamente las clases semánticas (`bg-surface`, `text-ink-primary`, `bg-focus`, `nordic-card`, etc.) especificadas en este documento.
