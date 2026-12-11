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
  // Menú móvil hamburguesa compartido en portada y fichas de barrio
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');
  if (mobileMenuBtn && mobileNavDrawer) {
    const closeMobileMenu = () => {
      mobileNavDrawer.classList.add('hidden');
      if (menuIconOpen) menuIconOpen.classList.remove('hidden');
      if (menuIconClose) menuIconClose.classList.add('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    };
    mobileMenuBtn.addEventListener('click', () => {
      const willOpen = mobileNavDrawer.classList.contains('hidden');
      mobileNavDrawer.classList.toggle('hidden');
      if (menuIconOpen) menuIconOpen.classList.toggle('hidden', willOpen);
      if (menuIconClose) menuIconClose.classList.toggle('hidden', !willOpen);
      mobileMenuBtn.setAttribute('aria-expanded', String(willOpen));
    });
    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMobileMenu();
    });
  }

  // Desplegable accesible «Barrios ▾» compartido en inicio y fichas de barrio
  const barriosBtn = document.getElementById('barrios-dropdown-btn');
  const barriosMenu = document.getElementById('barrios-dropdown-menu');
  const barriosChevron = document.getElementById('barrios-dropdown-chevron');
  if (barriosBtn && barriosMenu) {
    const setBarriosMenu = (open) => {
      barriosMenu.classList.toggle('hidden', !open);
      barriosBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (barriosChevron) barriosChevron.classList.toggle('rotate-180', open);
    };
    barriosBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setBarriosMenu(barriosMenu.classList.contains('hidden'));
    });
    document.querySelectorAll('.barrios-menu-item').forEach((item) => {
      item.addEventListener('click', () => setBarriosMenu(false));
    });
    document.addEventListener('click', (e) => {
      if (!document.getElementById('barrios-dropdown-wrap')?.contains(e.target)) setBarriosMenu(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setBarriosMenu(false);
    });
  }

  // Carruseles editoriales reutilizables ([data-carousel]) con precarga instantánea
  document.querySelectorAll('[data-carousel]').forEach((carousel) => {
    const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
    const dots = Array.from(carousel.querySelectorAll('.carousel-dot'));
    if (slides.length === 0) return;
    let index = 0;
    let preloaded = false;
    const preloadSlides = () => {
      if (preloaded) return;
      preloaded = true;
      slides.forEach((s) => {
        s.removeAttribute('loading');
        if (s.src) {
          const loader = new Image();
          loader.src = s.src;
        }
      });
    };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          preloadSlides();
          io.disconnect();
        }
      }, { rootMargin: '300px' });
      io.observe(carousel);
    } else {
      preloadSlides();
    }
    const showSlide = (next) => {
      preloadSlides();
      index = (next + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('hidden', i !== index));
      dots.forEach((d, i) => {
        d.classList.toggle('bg-indigo-colonial', i === index);
        d.classList.toggle('bg-piedra', i !== index);
      });
    };
    carousel.querySelector('[data-carousel-prev]')?.addEventListener('click', () => showSlide(index - 1));
    carousel.querySelector('[data-carousel-next]')?.addEventListener('click', () => showSlide(index + 1));
  });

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

  // Controlador Fade In-Out granular (por encabezados, tarjetas y bloques visuales)
  const granularTargets = Array.from(
    document.querySelectorAll(
      'main > section:not(:first-child) .max-w-2xl, ' +
      'main > section:not(:first-child) .editorial-card, ' +
      '#el-codigo .grid > div, ' +
      '#ruta-amanecer-banner, #calculadora-cop, #safe-bay-map, #map-detail-card, #descargar-mapa > div > div'
    )
  ).filter((el) => el.id !== 'hero-featured-card');

  // Evitar que contenedores padres gigantes disparen todo el bloque de golpe
  document.querySelectorAll('.section-reveal').forEach((el) => {
    if (el.id === 'barrios' || el.id === 'cronicas' || el.id === 'preguntas' || el.closest('#el-codigo, #mapa-seguro, #descargar-mapa')) {
      el.classList.remove('section-reveal', 'is-visible');
    }
  });

  granularTargets.forEach((el) => el.classList.add('section-reveal'));
  const revealNodes = Array.from(document.querySelectorAll('.section-reveal'));

  if (revealNodes.length > 0 && 'IntersectionObserver' in window && !prefersReducedMotion.matches) {
    document.documentElement.classList.add('has-reveal-js');
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-visible', entry.isIntersecting);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );
    revealNodes.forEach((node) => revealObserver.observe(node));
  } else {
    revealNodes.forEach((node) => node.classList.add('is-visible'));
  }

  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterFeedback = document.getElementById('newsletter-feedback');

  // ─── Medición de eventos (descarga del Mapa PDF) ──────────────────────────
  // Sin cookies ni rastreadores de terceros: emite un evento propio, lo
  // reenvía a Google Tag Manager / GA4 si existen y lo registra en Supabase
  // (primera parte, sin datos personales) para conocer la conversión real.
  let downloadLogWarned = false;
  let downloadLogDisabled = false;
  try {
    downloadLogDisabled = window.sessionStorage.getItem('cs_dl_log_disabled') === '1';
  } catch (_) { /* almacenamiento bloqueado: se intenta igualmente */ }

  function trackEvent(eventName, params = {}) {
    const payload = { event: eventName, ...params, timestamp: new Date().toISOString() };

    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push(payload);
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
    document.dispatchEvent(new CustomEvent('casa-sofia:event', { detail: payload }));

    if (supabaseClient && config.LOG_DOWNLOAD_EVENTS !== false && !downloadLogDisabled) {
      const table = config.DOWNLOAD_EVENTS_TABLE || 'download_events';
      supabaseClient
        .from(table)
        .insert([
          {
            event_name: eventName,
            source: params.source || null,
            file_path: params.file || null,
            page_path: window.location.pathname,
          },
        ])
        .then(({ error }) => {
          if (!error) return;
          // La tabla aún no existe o RLS no permite insertar: se desactiva
          // el registro durante la sesión para no repetir peticiones.
          downloadLogDisabled = true;
          try {
            window.sessionStorage.setItem('cs_dl_log_disabled', '1');
          } catch (_) { /* sin almacenamiento disponible */ }
          if (!downloadLogWarned) {
            downloadLogWarned = true;
            console.info('Casa Sofía: registro de eventos no disponible todavía.', error.message);
          }
        })
        .catch(() => {});
    }

    return payload;
  }

  document.querySelectorAll('[data-track-download]').forEach((link) => {
    link.addEventListener('click', () => {
      trackEvent('mapa_pdf_descargado', {
        source: link.dataset.trackLocation || 'seccion_azul',
        file: link.getAttribute('href') || '',
        label: link.dataset.trackLabel || 'Mapa PDF Offline',
      });
    });
  });

  if (!newsletterForm || !newsletterFeedback) return;

  const submitBtn = newsletterForm.querySelector('button[type="submit"]');
  const defaultBtnText = submitBtn ? submitBtn.textContent : 'Suscribirme';

  function showFeedback(typeClass, message) {
    newsletterFeedback.className = `newsletter-feedback ${typeClass}`;
    newsletterFeedback.textContent = message;
  }

  newsletterForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Trampa invisible antispam: si un bot la rellena, se ignora sin error
    if (newsletterForm.querySelector('input[name="website_url"]')?.value) return;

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

// Conversor editorial compartido COP -> USD / EUR (API gratuita con caché 24h y respaldo offline)
(() => {
  const FX_CACHE_KEY = 'casa_sofia_fx_cop_v1';
  const FX_CACHE_TTL_MS = 24 * 60 * 60 * 1000;
  const FALLBACK_FX_RATES = { USD: 1 / 3500, EUR: 1 / 3800 };
  let activeRates = { ...FALLBACK_FX_RATES };
  const listeners = [];

  function readCachedRates() {
    try {
      const raw = window.localStorage.getItem(FX_CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed.timestamp !== 'number' || !parsed.rates) return null;
      if (Date.now() - parsed.timestamp >= FX_CACHE_TTL_MS) return null;
      const usd = Number(parsed.rates.USD);
      const eur = Number(parsed.rates.EUR);
      if (!(usd > 0) || !(eur > 0)) return null;
      return { USD: usd, EUR: eur };
    } catch (_) {
      return null;
    }
  }

  function saveCachedRates(rates) {
    try {
      window.localStorage.setItem(FX_CACHE_KEY, JSON.stringify({ rates, timestamp: Date.now() }));
    } catch (_) { /* Modo privado o almacenamiento bloqueado */ }
  }

  function formatPair(amountCOP) {
    const usd = (amountCOP * activeRates.USD).toFixed(2);
    const eur = (amountCOP * activeRates.EUR).toFixed(2);
    return `≈ $${usd} USD · €${eur} EUR`;
  }

  function formatRange(minCOP, maxCOP) {
    const usdMin = (minCOP * activeRates.USD).toFixed(2);
    const usdMax = (maxCOP * activeRates.USD).toFixed(2);
    const eurMin = (minCOP * activeRates.EUR).toFixed(2);
    const eurMax = (maxCOP * activeRates.EUR).toFixed(2);
    return `≈ $${usdMin}–$${usdMax} USD · €${eurMin}–€${eurMax} EUR`;
  }

  function renderAllFxNodes() {
    document.querySelectorAll('[data-cop]').forEach((el) => {
      const cop = Number(el.getAttribute('data-cop'));
      if (cop > 0) el.textContent = formatPair(cop);
    });
    document.querySelectorAll('[data-cop-min][data-cop-max]').forEach((el) => {
      const min = Number(el.getAttribute('data-cop-min'));
      const max = Number(el.getAttribute('data-cop-max'));
      if (min > 0 && max >= min) el.textContent = formatRange(min, max);
    });
    listeners.forEach((fn) => { try { fn(); } catch (_) {} });
  }

  async function loadRatesOnce() {
    const cached = readCachedRates();
    if (cached) {
      activeRates = cached;
      renderAllFxNodes();
      return;
    }
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timeoutId = controller ? window.setTimeout(() => controller.abort(), 4000) : null;
    try {
      const res = await fetch('https://open.er-api.com/v6/latest/COP', controller ? { signal: controller.signal } : undefined);
      if (!res.ok) return;
      const data = await res.json();
      const usd = Number(data?.rates?.USD);
      const eur = Number(data?.rates?.EUR);
      if (usd > 0 && eur > 0) {
        activeRates = { USD: usd, EUR: eur };
        saveCachedRates(activeRates);
        renderAllFxNodes();
      }
    } catch (_) {
      // Sin señal o API lenta: se mantiene FALLBACK_FX_RATES sin errores
    } finally {
      if (timeoutId) window.clearTimeout(timeoutId);
    }
  }

  window.CasaSofiaFX = {
    formatPair,
    formatRange,
    getRates: () => ({ ...activeRates }),
    onChange: (fn) => { if (typeof fn === 'function') listeners.push(fn); }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { renderAllFxNodes(); loadRatesOnce(); });
  } else {
    renderAllFxNodes();
    loadRatesOnce();
  }
})();

// Scrollspy y resaltado de sección para fichas de barrio (#historia, #paradas, #ficha-practica)
document.addEventListener('DOMContentLoaded', () => {
  const sectionIds = ['historia', 'paradas', 'ficha-practica'];
  const navLinks = Array.from(document.querySelectorAll('a.barrio-sec-link[href^="#"]'));
  if (navLinks.length === 0) return;

  const setActiveLink = (activeId) => {
    navLinks.forEach((link) => {
      const targetId = link.getAttribute('href').slice(1);
      const isActive = targetId === activeId;
      link.classList.toggle('text-indigo-colonial', isActive);
      link.classList.toggle('underline', isActive);
      link.classList.toggle('decoration-2', isActive);
      link.classList.toggle('underline-offset-8', isActive);
      link.classList.toggle('text-sepia', false);
      link.classList.toggle('text-tierra', !isActive);
      if (isActive) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  const highlightFichaCard = () => {
    const card = document.querySelector('#ficha-practica > div');
    if (!card) return;
    card.classList.add('ring-2', 'ring-indigo-colonial/45', 'transition-shadow', 'duration-500');
    window.setTimeout(() => {
      card.classList.remove('ring-2', 'ring-indigo-colonial/45');
    }, 1400);
  };

  document.querySelectorAll('a[href="#ficha-practica"]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      setActiveLink('ficha-practica');
      window.setTimeout(highlightFichaCard, 250);
    });
  });

  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
  const updateActiveOnScroll = () => {
    const isDesktop = window.innerWidth >= 1024;
    const scrollPos = window.scrollY + 140;
    let current = 'historia';
    for (const sec of sections) {
      if (isDesktop && sec.id === 'ficha-practica') continue;
      if (sec.offsetTop <= scrollPos) current = sec.id;
    }
    setActiveLink(current);
  };

  updateActiveOnScroll();
  window.addEventListener('scroll', updateActiveOnScroll, { passive: true });
});

// Scrollytelling sutil en fichas de barrio: barra de progreso (2.5px) y aparición escalonada de paradas
document.addEventListener('DOMContentLoaded', () => {
  const historiaEl = document.getElementById('historia');
  const paradasSection = document.getElementById('paradas');
  if (!historiaEl || !paradasSection) return;

  const bar = document.createElement('div');
  bar.id = 'cs-reading-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  let progRaf = null;
  const updateProgress = () => {
    progRaf = null;
    const doc = document.documentElement;
    const scrollable = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.max(0, Math.min(100, (window.scrollY / scrollable) * 100));
    bar.style.width = `${pct.toFixed(1)}%`;
  };
  const requestProgress = () => {
    if (progRaf === null) progRaf = window.requestAnimationFrame(updateProgress);
  };
  updateProgress();
  window.addEventListener('scroll', requestProgress, { passive: true });
  window.addEventListener('resize', requestProgress, { passive: true });

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const paradaCards = Array.from(paradasSection.querySelectorAll('.editorial-card'));
  if (!prefersReduced && paradaCards.length > 0 && 'IntersectionObserver' in window) {
    paradaCards.forEach((card, idx) => {
      card.classList.add('parada-stagger');
      card.style.transitionDelay = `${idx * 90}ms`;
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    paradaCards.forEach((card) => io.observe(card));
  }
});

// Solicitudes de caminatas piloto por barrio (#barrio-booking-form -> Supabase)
document.addEventListener('DOMContentLoaded', () => {
  const bookingForm = document.getElementById('barrio-booking-form');
  const bookingFeedback = document.getElementById('booking-confirm');
  if (!bookingForm || !bookingFeedback) return;

  const submitBtn = bookingForm.querySelector('button[type="submit"]');
  const defaultBtnText = submitBtn ? submitBtn.textContent : 'Solicitar cupo';
  const defaultSuccessText = bookingFeedback.textContent.trim();

  const showBookingFeedback = (isError, message) => {
    bookingFeedback.classList.remove('hidden', 'bg-manglar-bg', 'text-manglar', 'bg-alerta-bg', 'text-alerta');
    if (isError) bookingFeedback.classList.add('bg-alerta-bg', 'text-alerta');
    else bookingFeedback.classList.add('bg-manglar-bg', 'text-manglar');
    bookingFeedback.textContent = message;
  };

  bookingForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (bookingForm.querySelector('input[name="website_url"]')?.value) return;

    const barrio = bookingForm.dataset.barrio || window.location.pathname.replace(/^.*\//, '').replace('.html', '') || 'cartagena';
    const name = bookingForm.querySelector('input[name="name"]')?.value.trim() || '';
    const emailRaw = bookingForm.querySelector('input[name="email"]')?.value.trim() || '';
    const email = emailRaw.toLowerCase();
    const privacyChecked = Boolean(bookingForm.querySelector('input[type="checkbox"]')?.checked);
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailValid || !privacyChecked) {
      showBookingFeedback(true, 'Por favor, ingresa tu nombre, un correo válido y acepta la Política de Privacidad.');
      return;
    }

    if (!supabaseClient) {
      showBookingFeedback(true, 'Servicio de solicitudes no disponible en este momento. Escríbenos a hola@casasofiacartagena.com.');
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';
    }

    try {
      const table = config.BOOKINGS_TABLE || 'pilot_bookings';
      const { error } = await supabaseClient
        .from(table)
        .insert([{ barrio, name, email, privacy_accepted: true, page_path: window.location.pathname }]);
      if (error) throw error;
      showBookingFeedback(false, defaultSuccessText || '✓ Solicitud registrada. Te enviaremos los horarios disponibles esta semana.');
      bookingForm.reset();
    } catch (err) {
      console.error('Error al registrar solicitud de caminata en Supabase:', err);
      showBookingFeedback(true, 'No pudimos registrar tu solicitud ahora mismo. Intenta de nuevo o escribe a hola@casasofiacartagena.com.');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = defaultBtnText;
      }
    }
  });
});

// Carga suave (Fade-In) para imágenes con loading="lazy" sin tocar el Hero/LCP
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
    const reveal = () => img.classList.add('is-loaded');
    if (img.complete && img.naturalWidth > 0) {
      reveal();
    } else {
      img.addEventListener('load', reveal, { once: true });
      img.addEventListener('error', reveal, { once: true });
    }
  });
});
