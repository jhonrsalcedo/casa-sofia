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
  // Controlador Parallax Slow Travel (60 fps, transform: translate3d, Respeta prefers-reduced-motion)
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const parallaxNodes = Array.from(document.querySelectorAll('[data-parallax]'));
  const parallaxImgNodes = Array.from(document.querySelectorAll('[data-parallax-img]'));
  let rafId = null;

  function updateParallax() {
    rafId = null;
    if (prefersReducedMotion.matches) {
      parallaxNodes.forEach((node) => {
        node.style.transform = '';
      });
      parallaxImgNodes.forEach((node) => {
        node.style.removeProperty('--parallax-y');
      });
      return;
    }

    const viewportH = window.innerHeight || 800;
    parallaxNodes.forEach((node) => {
      const rawSpeed = parseFloat(node.getAttribute('data-parallax') || '0.08');
      const speed = Math.max(0.04, Math.min(0.12, Math.abs(rawSpeed))) * (rawSpeed < 0 ? -1 : 1);
      const rect = node.getBoundingClientRect();
      const centerDelta = rect.top + rect.height / 2 - viewportH / 2;
      const offset = Math.max(-22, Math.min(22, -centerDelta * speed));
      node.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
    });

    parallaxImgNodes.forEach((node) => {
      const rawSpeed = parseFloat(node.getAttribute('data-parallax-img') || '0.06');
      const speed = Math.max(0.03, Math.min(0.09, Math.abs(rawSpeed))) * (rawSpeed < 0 ? -1 : 1);
      const rect = node.getBoundingClientRect();
      const centerDelta = rect.top + rect.height / 2 - viewportH / 2;
      const offset = Math.max(-14, Math.min(14, -centerDelta * speed));
      node.style.setProperty('--parallax-y', `${offset.toFixed(2)}px`);
    });
  }

  function requestParallaxTick() {
    if (rafId !== null || prefersReducedMotion.matches || (parallaxNodes.length === 0 && parallaxImgNodes.length === 0)) return;
    rafId = window.requestAnimationFrame(updateParallax);
  }

  if (parallaxNodes.length > 0 || parallaxImgNodes.length > 0) {
    updateParallax();
    window.addEventListener('scroll', requestParallaxTick, { passive: true });
    window.addEventListener('resize', requestParallaxTick, { passive: true });
    if (typeof prefersReducedMotion.addEventListener === 'function') {
      prefersReducedMotion.addEventListener('change', updateParallax);
    }
  }

  // Controlador Fade In-Out de Secciones (IntersectionObserver pausado)
  const revealSections = Array.from(document.querySelectorAll('.section-reveal'));
  if (revealSections.length > 0 && 'IntersectionObserver' in window && !prefersReducedMotion.matches) {
    document.documentElement.classList.add('has-reveal-js');
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-visible', entry.isIntersecting);
        });
      },
      { threshold: 0.06, rootMargin: '-24px 0px -24px 0px' }
    );
    revealSections.forEach((section) => revealObserver.observe(section));
  } else {
    revealSections.forEach((section) => section.classList.add('is-visible'));
  }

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
