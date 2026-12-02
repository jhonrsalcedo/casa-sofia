---
name: modern-web-guidance
description: Estándares modernos de ingeniería web (HTML5 semántico, CSS moderno Baseline, rendimiento, Core Web Vitals, accesibilidad WCAG y diseño responsive) para complementar la dirección de arte editorial de Casa Sofía.
---

# Modern Web Guidance — Estándares Técnicos para Casa Sofía

Aplica estas directrices técnicas cada vez que crees o modifiques vistas HTML/CSS/JS en este proyecto, en conjunto con `.agent/skills/casa-sofia-taste/SKILL.md` y `docs/DESIGN.md`:

## 1. HTML5 Semántico y Estructura Accesible
- Usa etiquetas estructurales nativas (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`) con jerarquía lógica de encabezados (`<h1>` único por página seguido de `<h2>` y `<h3>`).
- Todo control interactivo debe ser accesible por teclado (`:focus-visible` visible), incluir etiquetas `<label>` asociadas en formularios y atributos `aria-label` o `aria-expanded` en menús móviles y acordeones.

## 2. CSS Moderno (Baseline) y Diseño Responsive
- Prioriza Grid y Flexbox modernos, propiedades lógicas y tipografía fluida/equilibrada (`text-wrap: balance` en titulares, `font-variant-numeric: tabular-nums` en precios en `COP` y horarios).
- Garantiza cero desbordamiento horizontal (`overflow-x: hidden` controlado, contenedores flexibles sin anchos fijos rígidos) tanto en escritorio (`1440px`) como en móvil (`390px` «Modo Calle»).
- Mantén objetivos táctiles de mínimo `44px × 44px` (`min-h-[44px]`) en botones, filtros y enlaces móviles.

## 3. Rendimiento y Core Web Vitals
- Marca la imagen principal del Hero con `fetchpriority="high"` y aplica `loading="lazy"` en imágenes situadas debajo del pliegue inicial.
- Evita scripts bloqueantes innecesarios y asegura transiciones suaves basadas en propiedades compuestas (`transform`, `opacity`).
