# FASE 3: Prototipado, UI/UX y Generación de Código Frontend

**Proyecto:** Casa Sofía — Cartagena de Barrio, Colombia  
**Herramientas:** Google Stitch $\rightarrow$ Figma (Plan Free 3 Páginas) $\rightarrow$ Google Antigravity (`casa-sofia-taste` + `modern-web-guidance` + `docs/DESIGN.md`)  
**Estado:** Completado en v1.6 — Listo para contraste final con mockups PNG y conexión Fase 4

---

## 1. Entregables Implementados (`src/`)
- [x] **`src/index.html`:** Landing Page / Bitácora Cultural completa, responsive (`1440px` desktop y `390px` móvil *«Modo Calle»*), con menú hamburguesa accesible, 5 píldoras de filtro en vivo, Mapa Seguro Interactivo de la Bahía, **Calculadora de Presupuesto Justo en COP**, reproductor de memoria oral de Don Emiro (`01:24`), formulario Lead Magnet con consentimiento legal y enlace a `privacidad.html`, acordeón FAQ y SEO/Open Graph.
- [x] **`src/manga.html`:** Ficha detallada del *Barrio Manga: El Refugio Republicano* (`8 / 4` columnas), menú móvil, cápsula sonora de Don Emiro, 3 paradas a pie con tarifas en `COP`, sidebar sticky y modal de reserva para grupos de máximo 4 personas.
- [x] **`src/privacidad.html`:** Política de Privacidad, Cookies y Autorización de Datos Personales (Ley 1581 de Colombia / RGPD).
- [x] **`src/manifest.json` + `src/logo-oficial.svg`:** Configuración PWA instalable (*«Modo Calle»*).
- [x] **`src/sitemap.xml` + `src/robots.txt`:** Mapa del sitio y reglas SEO actualizadas.

## 2. Protocolo en Google Antigravity (`/plan`, `/browser`, `/diff`)
```text
/browser Arranca un servidor local en src/, abre index.html en escritorio (1280x800) y móvil (390x844) y compáralo visualmente con @docs/mockups/desktop-home.png, @docs/mockups/mobile-home.png y @docs/DESIGN.md. Verifica que el logo SVG (@specs/logo-oficial.svg), los 5 filtros de ritmo, los pines del Mapa Seguro, la Calculadora COP y los enlaces a manga.html y privacidad.html funcionen sin errores en consola.
```
