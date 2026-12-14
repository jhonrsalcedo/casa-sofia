<div align="center">
  <img src="specs/logo-oficial.svg" alt="Casa Sofía — Cartagena de Barrio" width="260" />

  <h3>Plataforma editorial de <em>slow travel</em>, precios transparentes en COP y turismo comunitario en Cartagena de Indias, Colombia.</h3>

  <p>
    <a href="https://casa-sofia-cartagena.netlify.app" target="_blank" rel="noopener noreferrer">
      <img src="https://img.shields.io/badge/Demo_en_Vivo-casa--sofia--cartagena.netlify.app-234B7A?style=for-the-badge&logo=netlify&logoColor=white" alt="Demo en Vivo en Netlify" />
    </a>
    <img src="https://img.shields.io/badge/PageSpeed_Escritorio-100%2F100-2D6A4F?style=for-the-badge&logo=googlechrome&logoColor=white" alt="PageSpeed Escritorio 100/100" />
    <img src="https://img.shields.io/badge/PageSpeed_M%C3%B3vil-97%2F100-234B7A?style=for-the-badge&logo=lighthouse&logoColor=white" alt="PageSpeed Móvil 97/100" />
  </p>

  <p>
    <a href="https://casa-sofia-cartagena.netlify.app"><strong>Explorar Web en Producción →</strong></a> ·
    <a href="#qué-demuestra-este-proyecto-stack-y-arquitectura">Arquitectura Técnica</a> ·
    <a href="#estructura-del-repositorio">Estructura</a> ·
    <a href="#cómo-ejecutar-en-local">Ejecutar en Local</a>
  </p>
</div>

---

## Sobre el Proyecto

**Casa Sofía** nació como proyecto integrador de **Emprendimiento con IA** y evolucionó hasta convertirse en un producto web real desplegado en producción (**v1.8.0**). Resuelve tres fricciones concretas del visitante en Cartagena de Indias: turismo masivo en el Centro Amurallado, opacidad en tarifas locales (taxis, comida de barrio) y comisiones abusivas de las OTAs tradicionales.

El sitio conecta cuatro rutas piloto curadas por franja horaria segura (**Barrio Manga**, **Getsemaní Profundo**, **La Boquilla** y **El Cabrero**), con precios verificados en pesos colombianos (`COP`), conversión en vivo a `USD`/`EUR`, mapa interactivo, memoria oral en audio y un **Mapa PDF Offline (400 KB)**.

---

## Métricas Verificadas en Producción (Google PageSpeed Insights)

Auditoría realizada sobre el despliegue en vivo (`https://casa-sofia-cartagena.netlify.app`):

| Entorno | Rendimiento | Accesibilidad | Prácticas Recomendadas | SEO | Carga Principal |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Escritorio** | **100 / 100** | **100 / 100** | **100 / 100** | **100 / 100** | `0.5 s` |
| **Móvil (4G simulado)** | **97 / 100** | **100 / 100** | **100 / 100** | **100 / 100** | `1.1 s` |

* **CSS compilado:** `src/css/tailwind.css` minificado a **27 KB** (cero runtime CDN en producción).
* **Imágenes optimizadas:** formato `.webp` con carga adaptativa `<picture>` en los *Heroes* (`800×450` para móvil y `1344×756` HD para escritorio) más *lazy fade-in* suave.

---

## Qué Demuestra Este Proyecto (Stack y Arquitectura)

* **Frontend Semántico & Diseño «Modo Calle»:**
  9 páginas HTML5 accesibles (`wcag`, objetivos táctiles mínimos de `44px`, contraste pensado para lectura bajo luz solar) construidas con **Tailwind CSS (`v3.4`)**, CSS custom (`src/css/styles.css`) y **Vanilla JS modular** (`src/js/main.js`).
* **Geolocalización y API de Divisas en Vivo:**
  Mapa interactivo con **Leaflet + OpenStreetMap** sincronizado con la **Calculadora de Presupuesto Justo (`COP`)** y conversión automática a `USD` y `EUR` mediante `open.er-api.com`.
* **Backend Serverless y Analítica Sin Cookies (Supabase):**
  Persistencia segura protegida con **Row Level Security (RLS)** en tres tablas independientes (`newsletter_subscribers`, `pilot_bookings` y `download_events`), con validación cliente/servidor y trampa antispam *honeypot*.
* **Seguridad HTTP y Cumplimiento Legal Dual:**
  Cabeceras estrictas en Netlify (`src/_headers`: `Content-Security-Policy`, `HSTS`, `frame-ancestors 'none'`), cumplimiento de **Ley 1581 (Colombia)** y **RGPD (UE)** (`privacidad.html`, `aviso-legal.html`, `politica-cookies.html`).
* **Protección de Secretos en Git:**
  `src/js/config.js` y `.env*` excluidos vía `.gitignore` (solo se versiona `src/js/config.example.js`), respaldados por hook local `pre-commit` que bloquea cualquier clave privada.
* **Flujo de Producto Asistido con IA:**
  Investigación estratégica, prototipado UI (*Google Stitch → Figma*), generación y optimización fotográfica editorial (`.webp`), síntesis de audio de memoria oral (*ElevenLabs*) e ingeniería asistida en **Google Antigravity**.

---

## Estado del Proyecto por Fases

- [x] **Fase 1:** Ideación, Buyer Personas, Benchmarking OTAs y Modelo de Negocio (`docs/01-estrategia-y-negocio.md`)
- [x] **Fase 2:** Sistema Visual *«Plaza de Barrio & Alegría Costeña»*, SVG Oficial y Copywriting (`docs/02-identidad-y-copywriting.md`)
- [x] **Fase 3:** Desarrollo Web Completo (Portada + 4 Barrios Piloto + Legales + 404), Tailwind Compilado, PageSpeed 100/97 y PWA (`docs/03-prototipado-y-desarrollo.md`)
- [x] **Fase 4:** Conexión Real con Supabase (`newsletter_subscribers`, `pilot_bookings`, `download_events`), RLS, CSP y Ley 1581/RGPD (`docs/04-automatizaciones-y-datos.md`)
- [x] **Fase 5:** Estrategia de Embudo, Calendario de Lanzamiento de 14 Días y Pitch Deck (`docs/05-lanzamiento-y-pitch.md`)

---

## Estructura del Repositorio

```text
casa-sofia/
├── AGENTS.md                            # Reglas de gobernanza y contexto maestro para agentes IA
├── CHANGELOG.md                         # Historial de versiones (v1.0 -> v1.8.0)
├── README.md                            # Documentación principal y presentación de portafolio
├── tailwind.config.js                   # Tokens tipográficos (Fraunces, Plus Jakarta Sans) y paleta
├── .agent/skills/
│   ├── casa-sofia-taste/SKILL.md        # Dirección de arte editorial y reglas Anti-AI-Slop
│   └── modern-web-guidance/SKILL.md     # Estándares HTML5, Core Web Vitals y accesibilidad WCAG
├── docs/                                # Documentación de producto, diseño, legal y mockups
│   ├── 00-biblia-marca-maestra-v3.0.md
│   ├── 01-estrategia-y-negocio.md
│   ├── 02-identidad-y-copywriting.md
│   ├── 03-prototipado-y-desarrollo.md
│   ├── 04-automatizaciones-y-datos.md
│   ├── 05-lanzamiento-y-pitch.md
│   ├── DATOS-LEGALES.md
│   ├── DESIGN.md
│   └── mockups/                         # Referencias iniciales desktop.png y mobile.png
├── specs/                               # Especificaciones desacopladas (Content-as-Data)
│   ├── barrios-data.json
│   ├── design-tokens.json
│   ├── logo-oficial.svg
│   └── seo-keywords.md
├── prompts/                             # Biblioteca de prompts reutilizables
│   ├── investigacion-y-personas.md
│   ├── figma-stitch-ui.md
│   └── google-flow-media.md
└── src/                                 # Código fuente desplegado en Netlify
    ├── index.html                       # Portada, mapa Leaflet, calculadora COP/FX y bitácora
    ├── manga.html                       # Ficha Barrio Manga + audio Don Emiro + reserva máx. 4
    ├── getsemani.html                   # Ficha Getsemaní Profundo
    ├── boquilla.html                    # Ficha La Boquilla (canoa cooperativa nativa)
    ├── el-cabrero.html                  # Ficha El Cabrero (Casa Núñez, Ermita y laguna)
    ├── aviso-legal.html                 # Aviso legal
    ├── privacidad.html                  # Política de privacidad (Ley 1581 / RGPD)
    ├── politica-cookies.html            # Política de cookies y medición sin rastreadores
    ├── 404.html                         # Página de error personalizada con acceso al Mapa PDF
    ├── _headers                         # Políticas CSP, HSTS y seguridad para Netlify
    ├── .htaccess                        # Reglas equivalentes para servidores Apache
    ├── manifest.json                    # Manifiesto PWA
    ├── robots.txt & sitemap.xml         # SEO técnico
    ├── css/
    │   ├── styles.css                   # Reglas editoriales, parallax y layout responsivo
    │   ├── tailwind-input.css           # Entrada Tailwind CLI
    │   └── tailwind.css                 # Bundle compilado y minificado (27 KB)
    ├── js/
    │   ├── config.example.js            # Plantilla pública de configuración Supabase
    │   └── main.js                      # Filtros, carruseles, audio, FX API, Leaflet y Supabase
    └── assets/
        ├── audio/memoria-oral-manga.mp3 # Relato de memoria oral del barrio
        ├── img/                         # Galerías optimizadas en WebP (incluye -hd.webp 1344px)
        └── mapa-cartagena-tranquila.pdf # Lead magnet offline comprimido (400 KB)
```

---

## Cómo Ejecutar en Local

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/jhonrsalcedo/casa-sofia.git
   cd casa-sofia
   ```

2. **Configurar credenciales públicas de Supabase (opcional para probar formularios):**
   ```bash
   cp src/js/config.example.js src/js/config.js
   ```
   Edita `src/js/config.js` con tu `SUPABASE_URL` y tu clave pública `SUPABASE_ANON_KEY` (el sitio carga y navega igualmente aunque no conectes Supabase).

3. **Levantar un servidor estático sobre `src/`:**
   ```bash
   python3 -m http.server 8080 --directory src
   ```
   Abre `http://localhost:8080` en tu navegador.

4. *(Opcional)* **Recompilar Tailwind CSS si modificas clases utilitarias:**
   ```bash
   npx tailwindcss@3.4.17 -i src/css/tailwind-input.css -o src/css/tailwind.css --minify
   ```

---

## Seguridad Git y Protección de Credenciales

* `.gitignore` excluye `src/js/config.js`, `.env*`, certificados (`*.pem`, `*.key`) y `docs/entregables/`.
* En el frontend únicamente se admite la clave pública (`anon` / `publishable`) respaldada por políticas RLS (`INSERT` controlado en Supabase).
* Antes de cada commit conviene comprobar `git status --short` y `git diff --cached --name-only`.

---

<div align="center">
  Desarrollado por <strong>Jhonatan Salcedo</strong> · <a href="https://casa-sofia-cartagena.netlify.app">Ver Demo en Producción</a>
</div>
