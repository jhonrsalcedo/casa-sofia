// Casa Sofía — Inicialización de Supabase y suscripción a la bitácora semanal

const config = window.CASA_SOFIA_CONFIG || {};
const SUPABASE_URL = config.SUPABASE_URL || '';
const SUPABASE_ANON_KEY = config.SUPABASE_ANON_KEY || '';

const supabaseClient =
  SUPABASE_URL &&
  SUPABASE_ANON_KEY &&
  window.supabase &&
  typeof window.supabase.createClient === 'function'
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

document.addEventListener('DOMContentLoaded', () => {
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterFeedback = document.getElementById('newsletter-feedback');

  if (!newsletterForm || !newsletterFeedback) return;

  const submitBtn = newsletterForm.querySelector('button[type="submit"]');
  const defaultBtnText = submitBtn ? submitBtn.textContent : 'Suscribirme';

  function showFeedback(typeClass, message) {
    newsletterFeedback.className = `newsletter-feedback ${typeClass}`;
    newsletterFeedback.textContent = message;
  }

  newsletterForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('sub-name')?.value.trim() || '';
    const emailRaw = document.getElementById('sub-email')?.value.trim() || '';
    const email = emailRaw.toLowerCase();
    const privacyChecked = Boolean(document.getElementById('sub-privacy')?.checked);
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    newsletterFeedback.className = 'newsletter-feedback';
    newsletterFeedback.textContent = '';

    if (!emailValid || !privacyChecked) {
      showFeedback(
        'is-error',
        'Por favor, ingresa un correo electrónico válido y acepta la Política de Privacidad.'
      );
      return;
    }

    if (!supabaseClient) {
      showFeedback(
        'is-error',
        'No se pudo inicializar el servicio de suscripción. Intenta recargar la página.'
      );
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';
    }

    try {
      const { error } = await supabaseClient
        .from('newsletter_subscribers')
        .insert([{ name: name || null, email, privacy_accepted: true }]);

      if (error) {
        if (error.code === '23505') {
          showFeedback(
            'is-duplicate',
            `El correo ${emailRaw} ya está suscrito a la bitácora semanal de Casa Sofía.`
          );
          return;
        }
        throw error;
      }

      showFeedback(
        'is-success',
        name
          ? `✓ ¡Gracias, ${name}! Tu suscripción a la bitácora semanal de Cartagena quedó confirmada.`
          : '✓ ¡Gracias! Tu suscripción a la bitácora semanal de Cartagena quedó confirmada.'
      );
      newsletterForm.reset();
    } catch (err) {
      console.error('Error al registrar suscripción en Supabase:', err);
      showFeedback(
        'is-error',
        'No pudimos completar tu suscripción en este momento. Por favor, inténtalo de nuevo.'
      );
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = defaultBtnText;
      }
    }
  });
});
