# Registro de Versiones (CHANGELOG) — Casa Sofía

## [v1.7.0] — Descarga Libre del Mapa PDF y Bitácora Unificada en la Sección Azul
- **Mapa PDF sin fricción (`src/index.html`):** La sección `#descargar-mapa` ahora ofrece un botón de descarga directa (`download`) del archivo `src/assets/mapa-cartagena-tranquila.pdf`, sin pedir correo ni registro, alineado con la hospitalidad real de Casa Sofía. Bajo el botón, un enlace discreto invita a la bitácora para recibir la versión actualizada de temporada.
- **Bitácora integrada arriba:** El formulario de la bitácora semanal (Nombre opcional, Correo, Suscribirme y primera capa legal Ley 1581 / RGPD) se trasladó a la sección azul sobre `#234B7A`, conectado a Supabase mediante `src/js/main.js`.
- **Eliminación de duplicidad:** Se retiró la sección `#newsletter` inferior y el formulario `lead-magnet-form` con su lógica JS, dejando un único punto de conversión.
- **Estilos (`src/css/styles.css`):** Nuevo bloque `.bitacora-block` con variantes de contraste sobre azul colonial (títulos en blanco, CTA en mango `#E6A82E`, enlaces y primera capa legal legibles) y limpieza de reglas `.newsletter-section` / `.newsletter-card` ya sin uso.
- **Medición de conversión (`src/js/main.js`):** El botón de descarga emite `mapa_pdf_descargado` (dataLayer/GA4 si existen, evento propio `casa-sofia:event` y registro sin datos personales en la tabla Supabase `download_events`). SQL y consultas documentados en `docs/04-automatizaciones-y-datos.md`. Si la tabla no existe, el registro se desactiva durante la sesión para no repetir peticiones.
- **Cache-busting:** Los scripts `js/config.js` y `js/main.js` se referencian con `?v=1.7.1` para evitar que el navegador ejecute versiones antiguas en caché.

## [v1.6.0] — Integración de `modern-web-guidance`, Prompts Móviles Stitch y Limpieza de Repositorio
- **Nuevo Skill Técnico (`.agent/skills/modern-web-guidance/SKILL.md`):** Incorporados estándares modernos de HTML5 semántico, CSS Baseline, accesibilidad WCAG (objetivos táctiles `44px`, `:focus-visible`) y rendimiento (*Core Web Vitals*) enlazados en `AGENTS.md`.
- **Biblioteca UI/UX Actualizada (`prompts/figma-stitch-ui.md`):** Añadidos los prompts optimizados para **Google Stitch** tanto en versión **Desktop (`1440px`)** como **Mobile «Modo Calle» (`390px`)**, evitando iconos rotos y alucinaciones geográficas.
- **Consolidación de Biblia Maestra (`docs/00-biblia-marca-maestra-v3.0.md`):** Unificada la versión `v2.1` con la Fase 1: añadidas la **Sección 4 (Arquitectura de Medios POEM y ciclo Propio → Ganado)**, la **Sección 5 (Estrategia de Redes Sociales MVP: Instagram y TikTok; descarte de LinkedIn y Facebook)**, la tabla resumen de las **5 fases del proyecto**, el protocolo de evolución (`specs/barrios-data.json`, `AGENTS.md`, `CHANGELOG.md`) y el aforo estricto unificado a **máximo 4 personas**.
- **Limpieza de Duplicidades:** Eliminados archivos redundantes antiguos (`00-biblia-marca-maestra-v2.md` y `00-biblia-marca-maestra-v2.1.md`), dejando `00-biblia-marca-maestra-v3.0.md` como única fuente estratégica y `README.md` actualizado para referenciar `v3.0` y contrastar `desktop-home.png` y `mobile-home.png`.

## [v1.5.0] — Consolidación Integral de Fuentes del Cuaderno en Estructura Modular
- Añadidos `prompts/investigacion-y-personas.md`, `prompts/google-flow-media.md` (fórmula en 5 pasos + Synthesia) y `specs/seo-keywords.md` ampliado.

## [v1.4.0] — Cierre Fase 3 y Preparación Completa para Google Antigravity
- Añadidos `docs/DESIGN.md`, `src/privacidad.html`, menú móvil «Modo Calle» (`390px`), Calculadora de Presupuesto Justo en COP y 5.º filtro de ritmo (*Amanecer Sin Gente*).

## [v1.3.0] — Fase 3: Ficha Detallada `src/manga.html`, PWA y SEO
- Creada la ficha completa del *Barrio Manga: El Refugio Republicano* (`8 / 4` columnas), audio de Don Emiro (`01:24`), 3 paradas a pie en `COP` y modal de reserva piloto (máx. 4 personas).

## [v1.2.0] — Fase 3 (Parte 1): Refinamiento Editorial `src/index.html`
- Generada y auditada la Home editorial refinando la exportación de Google Stitch con `casa-sofia-taste`.

## [v1.1.0] — Integración de TasteSkill Editorial para Antigravity
- Creado `.agent/skills/casa-sofia-taste/SKILL.md`.

## [v1.0.0] — Línea Base Inicial (Fases 1 y 2 Completadas)
- Consolidación de Biblia v2.0, Fase 1, Fase 2, tokens JSON, `logo-oficial.svg` y `barrios-data.json`.
