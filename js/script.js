/* ==================================================
   DOMINICANBOW — script.js
   Funcionalidades: dark mode, modales, alertas,
   formularios, efectos de scroll y más.
================================================== */

/* ==================== DARK MODE ==================== */
function toggleDarkMode() {
  const body   = document.body;
  const icon   = document.getElementById('dmIcon');
  const label  = document.getElementById('dmLabel');

  body.classList.toggle('dark-mode');

  if (body.classList.contains('dark-mode')) {
    icon.className  = 'bi bi-sun-fill';
    label.textContent = ' Modo Claro';
    localStorage.setItem('dombow_dark', '1');
  } else {
    icon.className  = 'bi bi-moon-stars-fill';
    label.textContent = ' Modo Oscuro';
    localStorage.setItem('dombow_dark', '0');
  }
}

/* Aplicar modo guardado al cargar (evita flash) */
(function applyStoredDark() {
  if (localStorage.getItem('dombow_dark') === '1') {
    document.body.classList.add('dark-mode');
    const icon  = document.getElementById('dmIcon');
    const label = document.getElementById('dmLabel');
    if (icon)  icon.className   = 'bi bi-sun-fill';
    if (label) label.textContent = ' Modo Claro';
  }
})();

/* ==================== NAVBAR SCROLL ==================== */
window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  if (!nav) return;
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

/* ==================== DATOS DE GÉNEROS ==================== */
const genreInfo = {
  dembow: {
    title: '🔥 Dembow Dominicano',
    content: `
      <p>El <strong>Dembow</strong> es el género urbano nacido en Jamaica que encontró su expresión más explosiva en 
      la República Dominicana. Ritmo acelerado, letras callejeras y producción electrónica definen este sonido que 
      hoy conquista el mundo.</p>
      <h6 class="mt-3 mb-2">Características principales:</h6>
      <ul>
        <li>Beat acelerado entre 120–130 BPM</li>
        <li>Kick y hi-hats sincopados característicos</li>
        <li>Letras sobre la vida urbana y el barrio</li>
        <li>Producción 100% digital con samples caribeños</li>
      </ul>
      <h6 class="mt-3 mb-2">Artistas clave:</h6>
      <p><strong>El Alfa, Rochy RD, Chimbala, Tokischa, Bulin 47, Kiko el Crazy, Omega "El Fuerte"</strong></p>
    `
  },
  bachata: {
    title: '💙 Bachata',
    content: `
      <p>La <strong>Bachata</strong> es el género más reconocido de la República Dominicana a nivel mundial. 
      En 2019, la UNESCO la declaró <em>Patrimonio Cultural Inmaterial de la Humanidad</em>.</p>
      <h6 class="mt-3 mb-2">Características principales:</h6>
      <ul>
        <li>Guitarras melódicas de cuatro cuerdas</li>
        <li>Letras románticas, melancólicas y expresivas</li>
        <li>Ritmo entre 100–110 BPM, sensual y cadencioso</li>
        <li>Bongos, güira y maracas como percusión</li>
      </ul>
      <h6 class="mt-3 mb-2">Artistas clave:</h6>
      <p><strong>Romeo Santos, Prince Royce, Aventura, Frank Reyes, Antony Santos, Raulín Rodríguez</strong></p>
    `
  },
  merengue: {
    title: '🎺 Merengue',
    content: `
      <p>El <strong>Merengue</strong> es el baile y ritmo nacional de la República Dominicana. 
      Alegre, veloz y festivo, es uno de los géneros más bailados del mundo y símbolo máximo de 
      la identidad dominicana.</p>
      <h6 class="mt-3 mb-2">Características principales:</h6>
      <ul>
        <li>Ritmo rápido y festivo, entre 130–160 BPM</li>
        <li>Instrumentos: acordeón, saxofón, güira y tambora</li>
        <li>Letras alegres, picarescas y celebratorias</li>
        <li>Baile en pareja con paso típico sincronizado</li>
      </ul>
      <h6 class="mt-3 mb-2">Artistas clave:</h6>
      <p><strong>Juan Luis Guerra, Wilfrido Vargas, Johnny Ventura, Milly Quezada, Fernando Villalona</strong></p>
    `
  },
  trap: {
    title: '🎤 Trap RD',
    content: `
      <p>El <strong>Trap Dominicano</strong> fusiona la oscuridad del trap americano con la esencia 
      urbana y el calor caribeño del barrio dominicano. Una nueva generación de artistas lleva 
      este sonido al mundo.</p>
      <h6 class="mt-3 mb-2">Características principales:</h6>
      <ul>
        <li>Hi-hats dobles y triples muy rápidos</li>
        <li>Líneas de bajo pesadas y distorsionadas</li>
        <li>Fuerte uso de Auto-tune y efectos vocales</li>
        <li>Fusión con dembow, reggaetón y R&B</li>
      </ul>
      <h6 class="mt-3 mb-2">Artistas clave:</h6>
      <p><strong>Natti Natasha, Tokischa, El Fecho RD, Yaisel LM, Rochy RD, Secreto</strong></p>
    `
  }
};

/* ==================== MOSTRAR MODAL DE GÉNERO ==================== */
function showGenreModal(genre) {
  const data = genreInfo[genre];
  if (!data) return;
  document.getElementById('genreModalTitle').textContent = data.title;
  document.getElementById('genreModalBody').innerHTML   = data.content;
  new bootstrap.Modal(document.getElementById('genreModal')).show();
}

/* ==================== POLÍTICA DE PRIVACIDAD ==================== */
function openPrivacyModal(e) {
  if (e) e.preventDefault();
  new bootstrap.Modal(document.getElementById('privacyModal')).show();
}

function acceptPrivacy() {
  localStorage.setItem('dombow_privacy', '1');
  showToast('✅ Políticas de privacidad aceptadas. ¡Gracias!');
  bootstrap.Modal.getInstance(document.getElementById('privacyModal')).hide();
}

/* ==================== TOAST ==================== */
function showToast(msg) {
  const el = document.getElementById('liveToast');
  if (!el) return;
  document.getElementById('toastMsg').textContent = msg;
  new bootstrap.Toast(el, { delay: 4500 }).show();
}

/* ==================== NEWSLETTER ==================== */
function subscribeNewsletter() {
  const inputs = document.querySelectorAll('.newsletter-input');
  inputs.forEach(inp => {
    const email = inp.value.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showAlert('⚠️ Por favor ingresa un correo electrónico válido.', 'warning');
      inp.focus();
      return;
    }
    inp.value = '';
    showToast('📧 ¡Suscripción exitosa! Recibirás las últimas novedades de DominicanBow.');
  });
}

/* ==================== ALERT HELPER ==================== */
function showAlert(msg, type = 'info') {
  /* Usa alert nativo del navegador con emoji para hacerlo más visual */
  const icons = { info:'ℹ️', warning:'⚠️', success:'✅', danger:'❌' };
  alert(`${icons[type] || '🎵'} DominicanBow\n\n${msg}`);
}

/* ==================== FORMULARIO DE CONTACTO ==================== */
function submitContactForm(e) {
  e.preventDefault();
  const name    = document.getElementById('cName')?.value.trim();
  const email   = document.getElementById('cEmail')?.value.trim();
  const subject = document.getElementById('cSubject')?.value.trim();
  const message = document.getElementById('cMessage')?.value.trim();

  if (!name || !email || !message) {
    showAlert('Por favor completa todos los campos obligatorios.', 'warning');
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showAlert('Por favor ingresa un correo electrónico válido.', 'warning');
    return;
  }

  /* Mostrar success */
  const form = document.getElementById('contactForm');
  const ok   = document.getElementById('formOK');
  if (form) form.classList.add('d-none');
  if (ok)   ok.classList.remove('d-none');
  showToast('✅ ¡Mensaje enviado! Te responderemos pronto. 🎵');

  /* Reiniciar después de 5 segundos */
  setTimeout(() => {
    if (form) { form.classList.remove('d-none'); form.reset(); }
    if (ok)   ok.classList.add('d-none');
  }, 5500);
}

/* ==================== SCROLL REVEAL ==================== */
function revealOnScroll() {
  document.querySelectorAll('.reveal').forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 60) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', revealOnScroll, { passive: true });

/* ==================== DOM READY ==================== */
document.addEventListener('DOMContentLoaded', () => {
  /* Trigger initial reveal */
  revealOnScroll();

  /* Welcome toast (sólo primera visita) */
  if (!sessionStorage.getItem('dombow_welcomed')) {
    sessionStorage.setItem('dombow_welcomed', '1');
    setTimeout(() => {
      showToast('🎶 ¡Bienvenido a DominicanBow! El ritmo del Caribe te espera.');
    }, 1200);
  }

  /* === Contador animado de estadísticas === */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => observer.observe(c));
  }
});

function animateCount(el) {
  const target = parseInt(el.getAttribute('data-count'), 10);
  const suffix = el.getAttribute('data-suffix') || '';
  let current  = 0;
  const step   = Math.ceil(target / 60);
  const timer  = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = current.toLocaleString('es-DO') + suffix;
  }, 25);
}
