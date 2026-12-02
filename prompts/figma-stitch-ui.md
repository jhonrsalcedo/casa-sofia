# Biblioteca de Prompts UI/UX (Google Stitch & Figma)

## 1. Prompt para Google Stitch — Home / Bitácora Cultural (Desktop 1440px)
```text
Design a modern, award-worthy editorial slow-travel landing page (Desktop 1440px, 12-column grid, generous vertical rhythm and whitespace) for "Casa Sofía — Cartagena de Barrio, Colombia", inspired by modern travel journals (Elsewhere by Lonely Planet, Condé Nast Traveler) and clean financial data clarity.

1. STRICT VISUAL SYSTEM ("Plaza de Barrio & Alegría Costeña"):
- Aesthetic: Warm independent cultural travel magazine. Tactile paper surfaces, crisp 1px borders, soft 12px rounded corners, zero neon gradients, zero countdown timers or FOMO urgency.
- Canvas Background: Papel Pergamino (#F5EFE4)
- Card & Sticky Navbar Surface: Tiza Cálida (#FBF8F3) with 1px solid border in Piedra Coralina (#E7DEC8)
- Primary CTA & Active Filter Pills: Añil Colonial (#234B7A) with crisp white bold text (#FFFFFF) and hover (#19375C)
- Secondary Accent (ONLY the accent over 'í' in Casa Sofía, map pins & Lead Magnet CTA): Rojo Cayena (#C94A38)
- Editorial Badges & Featured Tags: Amarillo Mango (#E6A82E) with dark text (#2B2623)
- Safety & Verified Status Pills: Verde Manglar (#2D6A4F) on soft background (#E3F1EA)
- Typography: Google Font "Fraunces" (SemiBold/Medium) for H1-H3 editorial headings (keep all headline letters in #2B2623) and "Plus Jakarta Sans" with tabular numerals for UI, schedules, and COP prices.

2. HEADER & WORDMARK (NO BROKEN IMAGES):
- Sticky Minimalist Navbar (#FBF8F3, 72px height, bottom border 1px #E7DEC8):
  - Do NOT include any <img> tag, placeholder icon, or user profile avatar.
  - Left: Clean typographic wordmark "Casa Sofía" in Fraunces (#2B2623) with ONLY the 'í' accented in Rojo Cayena (#C94A38), and uppercase tracking subtitle "CARTAGENA DE BARRIO".
  - Center: 4 clean navigation links ("Barrios", "Mapa Seguro", "Crónicas", "El Código") in Plus Jakarta Sans (#2B2623).
  - Right: Compact CTA button in Añil Colonial (#234B7A): "Mapa Offline Gratis".

3. ASYMMETRIC EDITORIAL HERO (7 / 5 COLUMNS):
- Left (7 cols): Badge #E6A82E "CARTAGENA DE INDIAS, COLOMBIA · RITMO SIN PRISA", H1 "La Cartagena que vive más allá de la muralla y las postales.", subtitle, 5 rhythm filter pills ("Todos los barrios" active in #234B7A, "Brisa & Calma", "Fritos & Café de Esquina", "Casonas & Arte Vivo", "Amanecer Sin Gente"), primary CTA "Descargar Mapa Offline Gratis", and social proof (+450 viajeros).
- Right (5 cols): Featured card "Barrio Manga: El Refugio Republicano" (4:00 PM – 6:45 PM, ✓ Tranquilidad 9/10, Taxi justo: ~$10.000 COP).

4. VALUE GRID, 4 PILOT NEIGHBORHOODS + DAWN HACK BANNER:
- 3-column value grid ("Otra forma de caminar Cartagena y sentir Colombia") + 2x2 Bento Grid (Manga, Getsemaní Profundo, La Boquilla, Pie de la Popa) + full-width highlight banner "Ruta Hack · 6:30 AM: El Centro en Silencio".

5. INTERACTIVE BAY SAFE MAP & FAIR COP CALCULATOR (8 / 4 SPLIT):
- Vector map of Cartagena Bay with 4 #C94A38 pins + active detail card + Fair Budget Calculator in COP.

6. ORAL HISTORY, CHRONICLES, LEAD MAGNET (#234B7A) & CLEAN FOOTER (#2B2623):
- 3-column gallery (Don Emiro 01:24 audio player in #E7DEC8, Clara from España, Mateo from Bogotá), full-width #234B7A Lead Magnet with privacy consent checkbox ("Ley 1581 / RGPD") and #C94A38 CTA button, 4-item FAQ accordion, and #2B2623 footer listing ONLY verified safe routes (Manga, Getsemaní Profundo, La Boquilla, Pie de la Popa, El Centro en Silencio 6:30 AM, San Diego). Do NOT mention Bazurto or La Matuna.
```

## 2. Prompt para Google Stitch — Mobile «Modo Calle» (390px)
```text
Create the Mobile version (390px width, single-column "Modo Calle" layout optimized for one-handed walking navigation and bright Caribbean sunlight readability) inside the same "Casa Sofía — Cartagena de Barrio, Colombia" project, inheriting the exact visual system from the desktop screen:
- High solar contrast (#F5EFE4 canvas, #FBF8F3 cards, #2B2623 ink, #234B7A primary CTA, #C94A38 accent, #E6A82E badges, #2D6A4F safety tags) and minimum 44px touch targets with zero horizontal overflow.
- Sticky 64px header with typographic wordmark "Casa Sofía" (ONLY 'í' in #C94A38), compact #234B7A CTA "Mapa Gratis", and 44x44px hamburger button.
- Single-column Hero with swipeable 44px rhythm pills, featured Manga card, stacked 4 pilot neighborhoods + 6:30 AM hack banner, vertical Bay Safe Map, Don Emiro 01:24 audio player, #234B7A Lead Magnet with privacy consent checkbox, FAQ accordion, and #2B2623 footer with ONLY verified safe routes.
```

## 3. Estrategia Figma (Plan Free — 3 Páginas, 0 Créditos con `html.to.design`)
- **Página 1 (`01 · Guía de Estilo & Logo`):** Pegar `specs/logo-oficial.svg` y crear Color Styles (`#234B7A`, `#C94A38`, `#E6A82E`, `#F5EFE4`, `#FBF8F3`, `#E7DEC8`, `#2B2623`, `#2D6A4F`) y Text Styles (`Fraunces` + `Plus Jakarta Sans`).
- **Página 2 (`02 · Web Desktop 1440px`):** Importar `src/index.html` y `src/manga.html` usando el plugin gratuito `html.to.design`.
- **Página 3 (`03 · Versión Móvil 390px`):** Vista «Modo Calle» a 1 columna con botones de altura mínima `44px`.
