# Design System: Casa Sofía — Cartagena de Barrio, Colombia

## 1. Identidad y Tono Visual
- **Estilo:** Editorial pausado (*slow travel*), cálido, cultural y transparente, inspirado en revistas de viaje independiente (*Elsewhere by Lonely Planet*, *Condé Nast Traveler*) y claridad financiera (*Stripe*).
- **Sensación:** Papel cálido bajo luz solar del Caribe, alto contraste sin deslumbramiento, amplios espacios de respiro y datos escaneables en pesos colombianos (`COP`).
- **Inmersión Cultural Obligatoria:** Mencionar explícitamente a **Cartagena de Indias, Colombia** y detalles sensoriales reales (tinto recién colado, brisa de la bahía en Manga, canoa sin motor en La Boquilla, palenqueras a las 6:30 AM).

## 2. Paleta de Color Oficial («Plaza de Barrio & Alegría Costeña» — Tokens CSS)
- `--color-primary`: `#234B7A` (Añil Colonial — Botones CTA principales, filtros activos, portal y palmera del logo)
- `--color-primary-hover`: `#19375C` (Añil Profundo — Hover y active de botones primarios)
- `--color-secondary`: `#C94A38` (Rojo Cayena — Arco exterior del logo, tilde sobre la «í», pines del mapa y CTA secundario)
- `--color-accent`: `#E6A82E` (Amarillo Mango — Arco medio del logo, insignias editoriales y sellos destacados)
- `--color-bg-primary`: `#F5EFE4` (Papel Pergamino — Fondo general del lienzo)
- `--color-bg-secondary`: `#FBF8F3` (Tiza Cálida — Tarjetas, navbar fija, modales y sidebars)
- `--color-surface-alt`: `#E7DEC8` (Piedra Coralina — Reproductor de memoria oral, cajas de tarifas COP y bordes `1px`)
- `--color-text-primary`: `#2B2623` (Tinta Sepia Oscura — Titulares y cuerpo principal)
- `--color-text-muted`: `#615850` (Tierra Apagada — Subtítulos, horarios y bajada del logo)
- `--color-success`: `#2D6A4F` sobre `#E3F1EA` (Verde Manglar — Insignias de seguridad y rutas verificadas)
- `--color-error`: `#C9312C` sobre `#FDECEB` (Carmesí Alerta — Errores de validación y alertas de horario)

## 3. Tipografía (Google Fonts)
- **Títulos (`h1`, `h2`, `h3`):** `'Fraunces', Georgia, serif`, pesos `500` y `600`, `text-wrap: balance`.
- **Cuerpo, UI y Tarifas:** `'Plus Jakarta Sans', system-ui, sans-serif`, pesos `400`, `500`, `600` y `700`, `font-variant-numeric: tabular-nums` para cifras en `COP` y horarios.

## 4. Layout, Logotipo y Componentes
- **Contenedor máximo:** `1280px` (`max-w-7xl`) centrado con padding lateral responsivo (`20px` móvil, `32px` tablet, `48px` desktop).
- **Objetivos táctiles:** Altura mínima de `44px` (`min-h-[44px]`) en todos los botones, enlaces de navegación e inputs móviles.
- **Navbar Sticky (`72px`):** Fondo `#FBF8F3` con desenfoque (`backdrop-blur-md`), logotipo SVG vectorial oficial *«Atardecer en la Bahía»* (`specs/logo-oficial.svg`) a la izquierda, enlaces centrales, botón CTA `#234B7A` (`Mapa Offline Gratis`) y menú hamburguesa accesible en móvil (`390px`).
