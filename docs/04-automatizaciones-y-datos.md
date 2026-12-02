# FASE 4: Automatizaciones, Base de Datos, Pagos y Legal

**Proyecto:** Casa Sofía — Cartagena de Barrio, Colombia  
**Módulos del Temario:** Mód. 5 (Pagos Stripe), Mód. 6 (Supabase / Sheets), Mód. 8 (RGPD/Cookies), Mód. 9 (Make/n8n/Zapier)  
**Estado:** Siguiente paso — Listo para implementar en Google Antigravity

---

## 1. Arquitectura de Datos y Captura de Leads
- **Formulario Lead Magnet (`src/index.html` — Mapa PDF Offline):** Campos `email` (obligatorio), `privacy-consent` (obligatorio, enlazado a `privacidad.html`) + campo *honeypot* oculto (`website_url`).
- **Formulario Reserva Piloto (`src/manga.html` — Caminata máx. 4 personas):** Campos `name`, `email`, `guests` (`1` a `4`), `booking-consent`.
- **Almacén de Datos (Google Sheets o Supabase):** Tabla `leads_mapa_offline`: `id`, `fecha_registro`, `email`, `origen`, `consentimiento_legal`.

## 2. Flujo No-Code (Make / Zapier / n8n o Web3Forms)
1. **Trigger:** Envío asíncrono (`fetch` POST) desde `@src/index.html` y `@src/manga.html` hacia el Webhook de Make/n8n/Zapier (o endpoint Web3Forms).
2. **Acción 1:** Guardar el contacto en Google Sheets / Supabase.
3. **Acción 2:** Enviar email automático de bienvenida con tono cálido colombiano y enlace directo al *Mapa PDF Offline*.
4. **Acción 3:** Notificación instantánea al fundador (Email / Telegram / Slack).

## 3. Prompt Listo para Conectar en Antigravity (`/plan`)
```text
/plan Conecta el formulario #lead-magnet-form de @src/index.html y #manga-booking-form de @src/manga.html mediante envío asíncrono (fetch POST) hacia [PEGA_AQUI_TU_WEBHOOK_O_WEB3FORMS_URL].
Requisitos obligatorios:
1. Mantén intactos todos los estilos, colores y reglas de @docs/DESIGN.md y @AGENTS.md.
2. Mientras se envía la solicitud, deshabilita el botón y cambia su texto a "Enviando...".
3. Si la respuesta es correcta, muestra el bloque verde de éxito y limpia los campos.
4. Si ocurre un error de red, muestra un aviso claro en Carmesí Alerta (#C9312C).
5. Verifica el envío real con /browser y revisa cambios con /diff.
```
