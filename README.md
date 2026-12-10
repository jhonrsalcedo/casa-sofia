# Casa Sofía — Cartagena de Barrio, Colombia (Repositorio Vivo v1.6)

Repositorio maestro y modular del proyecto **Casa Sofía**, una plataforma editorial de *slow travel* y turismo barrial seguro en **Cartagena de Indias, Colombia**.

Esta versión consolida toda la arquitectura de marca, las 5 fases del proyecto, las especificaciones técnicas desacopladas (`specs/`), los prompts reutilizables (`prompts/`), ambos skills activos de **Google Antigravity** (`.agent/skills/`) y el código frontend responsive de la Fase 3 (`src/`).

---

## Estado Actual por Fases (v1.6.0)
- [x] **Fase 1:** Ideación, Validación y Modelo de Negocio (`docs/01-estrategia-y-negocio.md`)
- [x] **Fase 2:** Identidad Visual, Copywriting y Arquitectura (`docs/02-identidad-y-copywriting.md`)
- [x] **Fase 3:** Prototipado, UI/UX, Skills (`casa-sofia-taste` + `modern-web-guidance`), Frontend Responsive (`src/index.html`, `src/manga.html`, `src/privacidad.html`), Calculadora COP, PWA y SEO
- [ ] **Fase 4:** Automatización No-Code (`fetch` Webhook -> Make/Zapier/n8n + Sheets/Supabase + Email automático + Stripe Sandbox) (`docs/04-automatizaciones-y-datos.md`)
- [ ] **Fase 5:** Lanzamiento 14 días, Embudo y Pitch Deck (`docs/05-lanzamiento-y-pitch.md`)

---

## Estructura de Carpetas del Proyecto

```text
casa-sofia-proyecto/
├── AGENTS.md                          # Constitución maestra para agentes IA (Antigravity, Cursor, Gemini)
├── CHANGELOG.md                       # Registro incremental de versiones (v1.0 -> v1.6)
├── README.md                          # Mapa general del proyecto y estado por fases
├── .agent/skills/
│   ├── casa-sofia-taste/
│   │   └── SKILL.md                   # Skill de artesanía editorial y reglas Anti-AI-Slop
│   └── modern-web-guidance/
│       └── SKILL.md                   # Estándares web modernos, rendimiento y accesibilidad (Chrome)
├── docs/                              # Documentación estratégica y entregables por fase
│   ├── 00-biblia-marca-maestra-v3.0.md # Fuente de verdad estratégica (sin código pesado)
│   ├── 01-estrategia-y-negocio.md     # [COMPLETADA] Fase 1: Modelo 4 etapas, SMART, Personas, DAFO
│   ├── 02-identidad-y-copywriting.md  # [COMPLETADA] Fase 2: Identidad, paleta, SVG, copy y wireframe
│   ├── 03-prototipado-y-desarrollo.md # [COMPLETADA] Fase 3: Stitch, Figma, Frontend, PWA y SEO
│   ├── 04-automatizaciones-y-datos.md # [SIGUIENTE]  Fase 4: Webhook No-Code, Sheets/Supabase, Stripe, Legal
│   ├── 05-lanzamiento-y-pitch.md      # [PENDIENTE]  Fase 5: Embudo 4 pasos, 14 días y Pitch Deck
│   ├── DESIGN.md                      # Sistema de diseño y tokens CSS para handoff Stitch -> Antigravity
│   └── mockups/                       # Guarda aquí desktop-home.png y mobile-home.png exportados de Stitch
│       └── README.md
├── specs/                             # Fuente de verdad técnica desacoplada (Content-as-Data)
│   ├── design-tokens.json             # Variables HEX, escalas Fraunces/Plus Jakarta Sans y grid 8pt
│   ├── barrios-data.json              # Base de datos curada de barrios, horarios y tarifas COP
│   ├── logo-oficial.svg               # Vector oficial "Atardecer en la Bahía"
│   └── seo-keywords.md                # Metadatos SEO, palabras clave visuales, hashtags y hooks
├── prompts/                           # Biblioteca de prompts reutilizables (bajo consumo de tokens)
│   ├── investigacion-y-personas.md    # Prompts de mercado/nicho (Perplexity) y Buyer Personas (Clara y Mateo)
│   ├── figma-stitch-ui.md             # Prompts UI/UX para Google Stitch (Desktop + Mobile 390px) y Figma
│   └── google-flow-media.md           # Estructura de vídeo en 5 pasos + prompts Google Flow / Synthesia
└── src/                               # Código fuente del MVP Web (Fase 3 completada)
    ├── index.html                     # Home / Bitácora Cultural (responsive + menú móvil + calculadora COP)
    ├── manga.html                     # Ficha Detallada Barrio Manga (layout 8/4 + audio + reserva máx. 4)
    ├── privacidad.html                # Política de Privacidad, Cookies y Datos (Ley 1581 / RGPD)
    ├── logo-oficial.svg               # Vector público para PWA y favicon
    ├── manifest.json                  # Manifiesto PWA "Modo Calle"
    ├── sitemap.xml                    # Mapa del sitio SEO
    └── robots.txt                     # Reglas para rastreadores
```

---

## Flujo de Trabajo en Google Antigravity

### 1. Contraste Visual Mockups vs. Código (`/browser`)
Copia tus archivos `desktop-home.png` y `mobile-home.png` dentro de `docs/mockups/`, abre la carpeta raíz `casa-sofia-proyecto` en **Google Antigravity** y lanza:
```text
/browser Arranca un servidor local en src/, abre index.html en escritorio (1280x800) y móvil (390x844) y compáralo visualmente con @docs/mockups/desktop-home.png, @docs/mockups/mobile-home.png y @docs/DESIGN.md. Verifica que el logo SVG (@specs/logo-oficial.svg), los filtros, la calculadora COP y los enlaces a manga.html y privacidad.html funcionen sin errores en consola.
```

### 2. Conexión de Formularios Reales — Fase 4 (`/plan`)
Una vez validada la interfaz, conecta los formularios siguiendo `docs/04-automatizaciones-y-datos.md`:
```text
/plan Conecta #lead-magnet-form de @src/index.html y #barrio-booking-form de las fichas de barrio mediante Supabase, respetando @AGENTS.md y @docs/DESIGN.md.
```

## Seguridad Git y Protección de Credenciales

Para evitar subir archivos privados o claves sensibles a GitHub:

1. **Archivos ignorados (`.gitignore`):** `src/js/config.js`, `.env`, `.env.*`, `*.pem`, `*.key`, `*.p12` y `*.sqlite` nunca se rastrean ni se suben. En el repositorio solo vive la plantilla pública `src/js/config.example.js`.
2. **Solo claves públicas en navegador:** En `src/js/config.js` únicamente se usa la clave pública (`publishable` / `anon`) protegida por políticas RLS en Supabase. **Nunca** coloques claves `service_role`, `sb_secret_`, `sk_live_` ni tokens privados en archivos del frontend.
3. **Bloqueo automático (`pre-commit`):** El hook local `.git/hooks/pre-commit` inspecciona los archivos preparados (`staged`) antes de cada `git commit` y detiene el commit si detecta `src/js/config.js`, `.env` o patrones de claves privadas.
4. **Verificación rápida antes de hacer `git push`:**
   ```bash
   git status --short
   git diff --cached --name-only
   ```
