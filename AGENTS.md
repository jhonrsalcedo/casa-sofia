# AGENTS.md — Contexto Maestro y Reglas de Gobernanza (Casa Sofía)

Este archivo actúa como índice de verdad para cualquier asistente de IA (**Google Antigravity**, Gemini, Cursor, Figma AI, Google Stitch, Google Flow) que trabaje en el proyecto **Casa Sofía**.

## 0. Skills y Documentos Clave en el Repositorio
- **Identidad, Paleta y Artesanía Editorial:** Lee `.agent/skills/casa-sofia-taste/SKILL.md` y `docs/DESIGN.md` antes de escribir o refinar interfaces HTML/Tailwind/JS o importar pantallas de Google Stitch.
- **Estándares Web Modernos, Rendimiento y Accesibilidad:** Lee `.agent/skills/modern-web-guidance/SKILL.md` antes de estructurar HTML5 semántico, CSS moderno, imágenes o componentes interactivos.
- **Mockups Visuales de Referencia:** Si existen capturas exportadas de Google Stitch en `docs/mockups/` (`desktop-home.png`, `mobile-home.png`), compáralas visualmente al usar `/browser`.

## 1. Identidad y Posicionamiento
- **Marca Principal:** Casa Sofía (`Cartagena de Barrio · Colombia`)
- **Sello Secundario:** Caleta Sofía (rutas secretas y mapa descargable de bolsillo)
- **Eslogan Principal:** *"La Cartagena que vive más allá de la muralla y las postales."*
- **Propuesta de Valor Única (UVP):** *"Experimenta la Cartagena y la Colombia auténtica a tu propio ritmo. Rutas seguras, precios justos y hospitalidad local sin turismo masivo."*
- **Inmersión Cultural Obligatoria:** Toda interfaz debe mencionar explícitamente a **Cartagena de Indias, Colombia**, evocando detalles sensoriales reales (tinto recién colado en la esquina, brisa de la bahía en Manga, canoa sin motor en La Boquilla, palenqueras al amanecer).
- **Tono de Voz:** Cálido, hospitalario, editorial, pausado, transparente y seguro. Habla como un amigo colombiano culto y de confianza.

## 2. Sistema Visual Oficial («Plaza de Barrio & Alegría Costeña»)
- **Tipografías (Google Fonts):**
  - Titulares (`H1`–`H3`): `Fraunces` (SemiBold 600 / Medium 500).
  - Cuerpo, UI, horarios y tarifas: `Plus Jakarta Sans` (400, 500, 600, 700).
- **Paleta Cromática Exacta (HEX):**
  - `Primary-Colonial-Indigo`: `#234B7A` (CTA principal, navegación activa, portal y palmera del logo)
  - `Primary-Indigo-Dark`: `#19375C` (Hover/active de botones primarios)
  - `Secondary-Cayena-Red`: `#C94A38` (Arco exterior del logo, tilde sobre la «í», pines de mapa y CTA Lead Magnet)
  - `Accent-Mango-Gold`: `#E6A82E` (Arco medio del logo, insignias editoriales y destacados)
  - `Bg-Parchment-Sand`: `#F5EFE4` (Fondo general de toda la web; evita deslumbramiento solar)
  - `Surface-Chalk-Warm`: `#FBF8F3` (Tarjetas, navbar fija, modales y sidebars)
  - `Surface-Stone-Sand`: `#E7DEC8` (Reproductor de memoria oral, cajas de tarifas COP y bordes `1px`)
  - `Text-Sepia-Ink`: `#2B2623` (Titulares y cuerpo de texto principal)
  - `Text-Muted-Earth`: `#615850` (Subtítulos, metadatos y bajada del logo)
  - `Status-Success`: `#2D6A4F` sobre `#E3F1EA` (Insignias de seguridad y rutas verificadas)
  - `Status-Error`: `#C9312C` sobre `#FDECEB` (Errores de formulario y alertas de horario)
- **Logotipo Oficial:** Usar siempre el SVG vectorial `specs/logo-oficial.svg` (*Atardecer en la Bahía* con tilde en `#C94A38`).

## 3. Reglas de Negocio Inquebrantables
1. **Prohibido el FOMO y clichés turísticos:** Nunca usar colores neón, contadores regresivos, mensajes de urgencia falsa (*"¡Últimos 2 cupos!"*) ni estética de fiesta masiva.
2. **Transparencia radical en precios:** Publicar siempre tarifas reales de referencia en pesos colombianos (`COP`) antes de que el viajero aborde un taxi o consuma en el barrio.
3. **Seguridad por franja horaria:** Indicar siempre la ventana horaria recomendada de calma y advertir cuando una ruta requiere reserva exclusiva con anfitriones locales verificados (ej. La Boquilla).
4. **Exclusividad ética:** Las caminatas piloto guiadas tienen un cupo estricto de **máximo 4 personas**.
5. **Objetivo principal de conversión:** Captar correos mediante la descarga gratuita del **Mapa PDF Offline de la Cartagena Tranquila**.

## 4. Protocolo de Trabajo en Google Antigravity
- Usa `/plan` antes de crear o modificar archivos para auditar tokens CSS, enlaces y lógica real.
- Menciona archivos específicos con `@archivo` (ej. `@src/index.html`, `@docs/DESIGN.md`) para realizar ediciones quirúrgicas sin regenerar el proyecto completo.
- Verifica cada cambio con `/browser` en resolución escritorio (`1280x800`) y móvil (`390x844` — *Modo Calle*) y revisa cambios con `/diff`.
