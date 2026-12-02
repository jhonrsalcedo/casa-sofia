# PROYECTO CASA SOFÍA — BIBLIA DE MARCA MAESTRA (v3.0)

**Propósito de este documento:** Fuente de verdad estratégica y visual de **Casa Sofía — Cartagena de Barrio, Colombia**. Diseñada sin peso técnico ni código incrustado para servir como documento rector en el cuaderno de trabajo y en entornos de IA.

---

## 1. Origen, Concepto e Identidad Verbal

### 1.1. Inspiración y Naming
El nombre nace como homenaje a **Iris Sofía** en profunda conexión con el alma de Colombia, la costa Caribe y la vida barrial de Cartagena de Indias:
- **Simbolismo de "Iris":** Representa el color vivo de las fachadas populares colombianas y la *mirada* (descubrir Cartagena y Colombia con otros ojos más allá de la postal comercial).
- **Simbolismo de "Sofía":** Proviene del griego *sabiduría*. Representa el conocimiento local, la curaduría experta y una anfitriona de confianza que guía sin prisas.
- **Marca Principal — Casa Sofía:** Refugio de hospitalidad colombiana y ritmo lento (*slow travel*). Rompe con la frialdad de una agencia tradicional; suena a casa abierta, terrazas con mecedoras y seguridad humana.
- **Sello Secundario — Caleta Sofía:** En el Caribe colombiano, una *caleta* es un refugio de aguas calmas y una joya secreta fuera del radar comercial; se utiliza como sello para las rutas secretas y el **Mapa PDF Offline**.

### 1.2. Propuesta de Valor Única (UVP), Eslóganes y Tono de Voz
- **Propuesta de Valor Única (UVP):** *"Experimenta la Cartagena y la Colombia auténtica a tu propio ritmo. Rutas seguras, precios justos y hospitalidad local sin turismo masivo."*
- **Eslogan Principal:** *"La Cartagena que vive más allá de la muralla y las postales."*
- **Eslóganes Secundarios:** *"Cartagena de Barrio · Colombia"* / *"Hospitalidad colombiana · Ritmo sin prisa."*
- **Inmersión Cultural:** Toda interfaz menciona explícitamente a **Cartagena de Indias, Colombia**, evocando detalles sensoriales reales (tinto recién colado en la esquina, brisa de la bahía en Manga, canoa sin motor en La Boquilla, palenqueras al amanecer y dominó en Getsemaní).
- **Tono de Voz:** Cálido, hospitalario, editorial, pausado, transparente y seguro. Habla como un amigo colombiano culto y de confianza.
- **Reglas Prohibidas:** Cero tácticas de urgencia falsa (*FOMO* como *"¡Últimos 2 cupos!"*), cero colores neón y cero recomendación de zonas masificadas o de alto riesgo (como Bazurto).

---

## 2. Logotipo Oficial («Atardecer en la Bahía») y Sistema Visual

### 2.1. Simbolismo del Logotipo (`specs/logo-oficial.svg`)
- **Arco Exterior — Rojo Cayena (`#C94A38`):** Umbral abierto de casa cartagenera y flores de cayena en los balcones.
- **Arco Medio — Amarillo Mango (`#E6A82E`):** Luz dorada del atardecer sobre la bahía y fachadas populares.
- **Portal Interior y Palmera — Añil Colonial (`#234B7A`):** Portones coloniales y brisa marina.
- **Tipografía y Tilde:** `Casa Sofía` en **Tinta Sepia Oscura (`#2B2623`)** con tilde en **Rojo Cayena (`#C94A38`)** sobre la «í» y bajada `CARTAGENA DE BARRIO` en **Tierra Apagada (`#615850`)**.

### 2.2. Paleta Oficial «Plaza de Barrio & Alegría Costeña»
| Token Semántico | Nombre Oficial | HEX | Rol en la Interfaz |
| :--- | :--- | :--- | :--- |
| `Primary-Colonial-Indigo` | **Añil Colonial** | `#234B7A` | Botones CTA principales, filtros activos y enlaces clave. |
| `Primary-Indigo-Dark` | **Añil Profundo** | `#19375C` | Estado *hover* y activo de botones primarios. |
| `Secondary-Cayena-Red` | **Rojo Cayena** | `#C94A38` | Pines del mapa, tilde del logo y botón de descarga Lead Magnet. |
| `Accent-Mango-Gold` | **Amarillo Mango** | `#E6A82E` | Etiquetas editoriales destacadas (*Brisa & Calma*, *Recomendado*). |
| `Bg-Parchment-Sand` | **Papel Pergamino** | `#F5EFE4` | Fondo general del sitio; evita deslumbramiento bajo sol directo. |
| `Surface-Chalk-Warm` | **Tiza Cálida** | `#FBF8F3` | Tarjetas editoriales, navbar fija, modales y sidebars. |
| `Surface-Stone-Sand` | **Piedra Coralina** | `#E7DEC8` | Reproductor de memoria oral, cajas de tarifas COP y bordes `1px`. |
| `Text-Sepia-Ink` | **Tinta Sepia Oscura** | `#2B2623` | Titulares (`Fraunces`) y texto principal. |
| `Text-Muted-Earth` | **Tierra Apagada** | `#615850` | Subtítulos, metadatos, horarios y bajada del logo. |
| `Status-Success` | **Verde Manglar** | `#2D6A4F` | Sobre `#E3F1EA`: sellos de seguridad y rutas verificadas. |
| `Status-Error` | **Carmesí Alerta** | `#C9312C` | Sobre `#FDECEB`: errores de formulario y alertas de horario. |

---

## 3. Estrategia Comercial, Buyer Personas y Modelo en 4 Etapas

- **Embudo de Confianza en 3 Escalones:** 1) Regalo útil (*Mapa PDF Offline* con tarifas reales en `COP`), 2) Prueba de valor gratuita en las guías web de barrios, 3) Experiencia íntima guiada por residentes verificados (**máximo 4 personas**).
- **Buyer Persona 1 — Clara (35 años, diseñadora gráfica de España):** Viajera cultural en pareja; busca calma, arquitectura auténtica y precios justos en `COP` sin acoso comercial.
- **Buyer Persona 2 — Mateo (29 años, programador de Bogotá):** Nómada digital teletrabajando un mes en Cartagena; busca *corrientazos* caseros, cafés tranquilos y seguridad peatonal.
- **Escalabilidad en 4 Etapas:**
  1. **Etapa 1 — MVP Editorial & Lead Magnet:** Directorio gratuito de barrios piloto y captación mediante el *Mapa PDF Offline de la Cartagena Tranquila*.
  2. **Etapa 2 — Red de Aliados Comunitarios:** Verificación presencial de actores barriales clave (cocineras de fritos, pescadores nativos de La Boquilla, cafés de barrio y artesanos).
  3. **Etapa 3 — Experiencias Piloto en Grupos Pequeños:** Caminatas guiadas por anfitriones locales (**máximo 4 personas**) con reserva directa.
  4. **Etapa 4 — Marketplace y Audioguías de Memoria Oral:** Calendario automatizado de reservas y venta de audioguías grabadas por residentes.

---

## 4. Arquitectura de Medios (Modelo POEM — Defensa frente a OTAs)

Para neutralizar la amenaza de las grandes OTAs (*Civitatis, Airbnb Experiences, GetYourGuide*) y evitar depender de algoritmos o comisiones de terceros, Casa Sofía estructura su captación en tres niveles donde todo el tráfico converge hacia activos propios:

| Tipo de Medio | Activos de Casa Sofía | Función Estratégica |
| :--- | :--- | :--- |
| **Medios Propios** *(Base del negocio)* | • **Sitio Web Oficial** (`index.html` y fichas de barrio como `manga.html`) con tarifas en `COP` y reserva directa (Stripe / WhatsApp).<br>• **Mapa PDF Offline *Caleta Sofía*** (Lead Magnet) y lista de suscriptores por correo.<br>• **Cápsulas de memoria oral** (ej. relato de Don Emiro) y futuras audioguías. | **Caja registradora sin comisiones y patrimonio digital.** Convierte visitantes en leads (meta inicial: 200 correos) y cierra reservas piloto (**máximo 4 personas**) sin intermediarios. |
| **Medios Pagados** *(Acelerador puntual)* | • **Retargeting en Meta Ads (Instagram)** dirigido únicamente a visitantes de la web que no descargaron el mapa.<br>• **Colaboraciones con micro-influencers de *slow travel*** mediante intercambio por experiencia piloto. | Superar la debilidad inicial de marca nueva sin tráfico, atrayendo viajeros cualificados de bajo coste sin recurrir a publicidad invasiva. |
| **Medios Ganados** *(Prueba social)* | • **Reseñas verificadas en Google** y recomendaciones boca a boca entre viajeros y nómadas.<br>• **Contenido Generado por el Usuario (UGC):** fotos y relatos de viajeros etiquetando a Casa Sofía.<br>• **Posicionamiento orgánico (SEO local)** por consultas de barrio y tarifas reales en `COP`. | Validar la seguridad y autenticidad del proyecto frente al miedo del viajero a sobrecostos o zonas inseguras. |

- **Ciclo de Conversión de Propio a Ganado (Cero FOMO):** Al cerrar cada caminata piloto (**máximo 4 personas**), el anfitrión entrega una **postal impresa con código QR** al mapa invitando al viajero a compartir su mirada tranquila de Cartagena; 24 horas después se envía un **mensaje cercano por WhatsApp o correo** con enlace directo para dejar una reseña honesta en Google, sin presiones ni incentivos artificiales.

---

## 5. Estrategia de Selección de Redes Sociales (Enfoque MVP)

Bajo el principio de **estar únicamente donde está el público objetivo y donde el producto luce**, Casa Sofía concentra sus recursos iniciales en **2 canales sociales** y descarta los que no encajan con su modelo B2C editorial:

- **Público Objetivo (Síntesis en una frase):** Viajeros culturales internacionales en pareja (*Clara*, 35 años, España) y nómadas digitales nacionales o extranjeros (*Mateo*, 29 años, Bogotá) que buscan recorrer los barrios tradicionales de Cartagena de Indias con calma, seguridad verificada y tarifas justas en `COP`, lejos del turismo masivo.

### Canales Elegidos (Top 2)
1. **Instagram (Canal Principal — Escaparate Editorial y Confianza Visual):**
   - *Por su público:* Concentra a viajeros culturales internacionales (25–45 años) que planifican viajes de autor y guardan guías visuales antes y durante su estancia en Colombia.
   - *Por su producto:* Luce la identidad *«Plaza de Barrio & Alegría Costeña»*, carruseles de tarifas justas en `COP`, fotografía arquitectónica de Manga y *Reels* pausados que transmiten seguridad y hospitalidad.
2. **TikTok (Canal Secundario — Descubrimiento Orgánico y Utilidad Práctica):**
   - *Por su público:* Conecta con nómadas digitales (*Mateo*) y alcanza gratuitamente a viajeros que aún no siguen la cuenta pero buscan referencias prácticas sobre Cartagena.
   - *Por su producto:* El vídeo vertical corto con sonido ambiente real (brisa en la bahía, canoa en La Boquilla, café colado) y micro-guías prácticas (*«Cómo ver el Centro Histórico a las 6:30 AM sin gente»*) impulsa clics directos hacia el *Mapa PDF Offline*.

### Canales Descartados en el MVP
- **LinkedIn:** Se descarta por ser un entorno estrictamente corporativo B2B ajeno al viajero B2C en destino; las alianzas puntuales con hoteles boutique se gestionan por contacto directo.
- **Facebook:** Se descarta como canal principal de marca para no duplicar esfuerzos en un formato menos afín a la estética editorial *slow travel* (se limita a escucha puntual en grupos de nómadas digitales).

---

## 6. Reglas Inquebrantables, Mapa de 5 Fases y Evolución Futura

### 6.1. Reglas de Negocio Inquebrantables
1. **Cero FOMO y cero clichés turísticos:** Prohibidos los colores neón, contadores regresivos, mensajes de urgencia falsa o estética de fiesta masiva.
2. **Transparencia radical en `COP`:** Publicar siempre tarifas reales de referencia en pesos colombianos (`COP`) antes de abordar un taxi o consumir en el barrio.
3. **Seguridad por franja horaria:** Indicar siempre la ventana horaria recomendada de calma y advertir cuando una ruta requiere reserva exclusiva con anfitriones locales verificados (ej. La Boquilla).
4. **Exclusividad ética:** Todas las caminatas piloto guiadas tienen un aforo estricto de **máximo 4 personas**.
5. **Conversión principal:** Captar correos mediante la descarga gratuita del **Mapa PDF Offline de la Cartagena Tranquila**.

### 6.2. Mapa Resumen de las 5 Fases del Proyecto
| Fase | Documento Rector | Enfoque Principal | Estado Actual |
| :--- | :--- | :--- | :--- |
| **Fase 1** | `docs/01-estrategia-y-negocio.md` | Ideación, validación, Buyer Personas, POEM y redes MVP | Completado y Validado |
| **Fase 2** | `docs/02-identidad-y-copywriting.md` | Identidad visual, tono de voz y arquitectura de información | Completado y Validado |
| **Fase 3** | `docs/03-prototipado-y-desarrollo.md` | Prototipado UI/UX (`src/index.html`, `src/manga.html`, `src/privacidad.html`) | Completado en v1.6 — Listo para contraste con mockups PNG |
| **Fase 4** | `docs/04-automatizaciones-y-datos.md` | Automatizaciones, captura de leads, pagos Stripe y legal/RGPD | Siguiente paso — Listo para implementar |
| **Fase 5** | `docs/05-lanzamiento-y-pitch.md` | Estrategia de lanzamiento (14 días), embudo y Pitch Deck | Guion listo — Ejecutar tras desplegar HTTPS en Fase 4 |

### 6.3. Protocolo de Evolución Futura
- **Datos estructurados de barrios:** Cualquier nuevo barrio, tarifa en `COP`, horario recomendado o cápsula de memoria oral debe registrarse primero en `specs/barrios-data.json` antes de reflejarse en las vistas HTML.
- **Gobernanza de IA y reglas:** Las actualizaciones a la identidad, paleta o reglas de negocio deben mantenerse sincronizadas en `AGENTS.md` y en este documento maestro.
- **Trazabilidad de versiones:** Todo hito estratégico, técnico o de limpieza documental debe quedar registrado cronológicamente en `CHANGELOG.md`.
