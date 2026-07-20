const data = window.KUDELKO_DATA;
const waLink = 'https://wa.me/5491145096613?text=' + encodeURIComponent('Hola KUDELKO, quisiera solicitar una consulta para una necesidad industrial.');

function buildMarkup() {
  const year = new Date().getFullYear();

  return `
    <header class="site-header" id="top">
      <a class="brand" href="#inicio" aria-label="Ir al inicio de KUDELKO">
        <span>KUDELKO</span>
        <small>Metalúrgica Industrial</small>
      </a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-label="Abrir menú">
        <span></span><span></span><span></span>
      </button>
      <nav class="site-nav" aria-label="Navegación principal">
        <a href="#empresa">Empresa</a>
        <a href="#servicios">Servicios</a>
        <a href="#trabajos">Trabajos</a>
        <a href="#galeria">Galería</a>
        <a href="#clientes-marcas">Clientes y Marcas</a>
        <a href="#contacto">Contacto</a>
            <a class="nav-cta" href="${waLink}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </nav>
    </header>

    <main id="contenido">
      <section class="hero" id="inicio">
        <div class="hero-overlay"></div>
        <div class="hero-content reveal">
          <p class="eyebrow">${data.hero.eyebrow}</p>
          <h1>${data.hero.title}</h1>
          <p class="lead">${data.hero.subtitle}</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="${waLink}" target="_blank" rel="noopener noreferrer">${data.hero.ctaPrimary}</a>
            <a class="btn btn-secondary" href="#servicios">${data.hero.ctaSecondary}</a>
          </div>
          <div class="hero-highlights">
            ${data.hero.highlights.map(item => `<span>${item}</span>`).join('')}
          </div>
        </div>
        <aside class="hero-card reveal" aria-label="Resumen de confianza industrial">
          <p class="card-label">Confianza industrial</p>
          <h2>Soluciones pensadas para operar sin interrupciones</h2>
          <ul>
            <li>Fabricación y reparación de piezas clave</li>
            <li>Atención técnica para equipos y componentes</li>
            <li>Respuesta ágil para mantenimiento industrial</li>
          </ul>
        </aside>
      </section>

      <section class="stats-strip" aria-label="Estadísticas de KUDELKO">
        ${data.stats.map(stat => `
          <article class="stat-card reveal">
            <strong class="counter" data-target="${stat.value}">${stat.value}</strong>
            <span>${stat.suffix}</span>
            <p>${stat.label}</p>
          </article>
        `).join('')}
      </section>

      <section class="section" id="empresa">
        <div class="section-heading reveal">
          <p class="eyebrow">Empresa</p>
          <h2>Cuando el repuesto no existe, lo desarrollamos con precisión</h2>
        </div>
        <div class="section-grid two-col">
          <div class="content-card reveal">
            <p>KUDELKO Metalúrgica combina experiencia industrial, criterio técnico y ejecución rigurosa para resolver necesidades de fabricación, reparación y mantenimiento.</p>
            <p>Trabajamos con equipos y componentes que exigen confiabilidad, tiempos cortos de respuesta y resultados duraderos.</p>
          </div>
          <div class="content-card reveal">
            <h3>Compromiso industrial</h3>
            <ul class="check-list">
              <li>Atención personalizada para cada proyecto</li>
              <li>Soluciones a medida según plano o muestra</li>
              <li>Enfoque en eficiencia, calidad y continuidad operativa</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="section" id="servicios">
        <div class="section-heading reveal">
          <p class="eyebrow">Servicios</p>
          <h2>Servicios industriales pensados para la operación real</h2>
        </div>
        <div class="services-grid">
          ${data.services.map(service => `
            <article class="service-card reveal">
              <div class="service-icon">${service.icon}</div>
              <h3>${service.title}</h3>
              <p>${service.description}</p>
            </article>
          `).join('')}
        </div>
      </section>

      <section class="section" id="trabajos">
        <div class="section-heading reveal">
          <p class="eyebrow">Trabajos realizados</p>
          <h2>Proyectos y trabajos orientados al rendimiento industrial</h2>
        </div>
        <div class="projects-grid">
          ${data.projects.map(project => `
            <article class="project-card reveal">
              <p class="project-category">${project.category}</p>
              <h3>${project.title}</h3>
              <p>${project.summary}</p>
            </article>
          `).join('')}
        </div>
      </section>

      <section class="section" id="galeria">
        <div class="section-heading reveal">
          <p class="eyebrow">Galería</p>
          <h2>Detalle de nuestro trabajo en taller y producción</h2>
        </div>
        <div class="gallery-grid">
          ${data.gallery.map(item => `
            <figure class="gallery-item reveal">
              <img src="${item.src}" alt="${item.alt}" loading="lazy" decoding="async" width="400" height="300">
              <figcaption>${item.title}</figcaption>
            </figure>
          `).join('')}
        </div>
      </section>

      <section class="section" id="clientes-marcas">
        <div class="section-heading reveal">
          <p class="eyebrow">Clientes y Marcas</p>
          <h2>Aliados industriales que exigen rendimiento, confianza y continuidad operativa</h2>
        </div>
        <div class="clients-marcas-grid">
          <article class="yale-highlight reveal">
            <p class="card-label">Cliente destacado</p>
            <h3>Yale</h3>
            <p>Fabricación de espárragos y piezas especiales para aplicaciones industriales que requieren precisión, resistencia y trazabilidad.</p>
            <ul class="yale-list">
              <li>Desarrollo de espárragos para montacargas y equipos de operación continua</li>
              <li>Fabricación de piezas especiales a medida según muestra o plano</li>
              <li>Soluciones técnicas orientadas a la durabilidad y al reemplazo confiable</li>
            </ul>
          </article>
          <div class="brand-shell reveal">
            <div class="brands-grid">
              ${data.brands.map(brand => `<span class="brand-pill">${brand}</span>`).join('')}
            </div>
          </div>
        </div>
      </section>

      <section class="section process-section">
        <div class="section-heading reveal">
          <p class="eyebrow">Proceso de trabajo</p>
          <h2>Una metodología simple, clara y orientada al resultado</h2>
        </div>
        <div class="process-grid">
          ${data.process.map(step => `
            <article class="process-card reveal">
              <span class="process-step">${step.step}</span>
              <h3>${step.title}</h3>
              <p>${step.description}</p>
            </article>
          `).join('')}
        </div>
      </section>

      <section class="section faq-section">
        <div class="section-heading reveal">
          <p class="eyebrow">FAQ</p>
          <h2>Preguntas frecuentes sobre nuestros servicios</h2>
        </div>
        <div class="faq-list">
          ${data.faq.map(item => `
            <details class="faq-item reveal">
              <summary>${item.question}</summary>
              <p>${item.answer}</p>
            </details>
          `).join('')}
        </div>
      </section>

      <section class="section contact-section" id="contacto">
        <div class="section-heading reveal">
          <p class="eyebrow">Contacto</p>
          <h2>Hablemos sobre tu próximo desafío industrial</h2>
        </div>
        <div class="section-grid two-col">
          <div class="contact-card reveal">
            <h3>KUDELKO Metalúrgica</h3>
            <p>${data.company.address}</p>
            <p>${data.company.phone}</p>
            <p>${data.company.email}</p>
            <a class="text-link" href="${waLink}" target="_blank" rel="noopener noreferrer">Escribinos por WhatsApp</a>
          </div>
          <form class="contact-form reveal" data-contact-form aria-label="Formulario de contacto">
            <label for="nombre">Nombre
              <input type="text" id="nombre" name="nombre" placeholder="Tu nombre" required aria-required="true">
            </label>
            <label for="email">Correo
              <input type="email" id="email" name="email" placeholder="tu@email.com" required aria-required="true">
            </label>
            <label for="mensaje">Mensaje
              <textarea id="mensaje" name="mensaje" rows="4" placeholder="Contanos tu necesidad" required aria-required="true"></textarea>
            </label>
            <button class="btn btn-primary" type="submit">Enviar consulta</button>
          </form>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div>
        <h3>KUDELKO Metalúrgica</h3>
        <p>© ${year} Todos los derechos reservados.</p>
      </div>
      <div>
        <h3>Visitanos</h3>
        <p>${data.company.address}</p>
      </div>
      <div>
        <h3>Contacto</h3>
        <p><a href="${waLink}" target="_blank" rel="noopener noreferrer">WhatsApp</a></p>
        <p><a href="https://www.instagram.com/kudelkometal" target="_blank" rel="noopener noreferrer">Instagram</a></p>
      </div>
    </footer>

    <a class="whatsapp-float" href="${waLink}" target="_blank" rel="noopener noreferrer" aria-label="Contactar por WhatsApp">
      <span aria-hidden="true">💬</span>
    </a>
  `;
}

document.getElementById('app').innerHTML = buildMarkup();

function addStructuredData() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'KUDELKO Metalúrgica',
    url: 'https://www.kudelko.com.ar/',
    logo: 'https://www.kudelko.com.ar/favicon.svg',
    description: 'Fabricación, reparación y mecanizado industrial de precisión.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'San Lorenzo 4796',
      addressLocality: 'Munro',
      addressRegion: 'Buenos Aires',
      addressCountry: 'AR'
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+54 9 11 4509-6613',
      contactType: 'sales',
      availableLanguage: ['Spanish']
    }
  };

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
}

function initHeader() {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  const navLinks = document.querySelectorAll('.site-nav a');

  const setHeaderState = () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  };

  window.addEventListener('scroll', setHeaderState, { passive: true });
  setHeaderState();

  toggle?.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 760) {
      nav.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
    }
  });
}

function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const animateCounter = (element) => {
    const target = Number(element.dataset.target || 0);
    const suffix = element.parentElement?.querySelector('span')?.textContent || '';
    const duration = 1400;
    const stepTime = 16;
    const steps = Math.ceil(duration / stepTime);
    const increment = target / steps;
    let start = 0;

    const formatNumber = (num) => {
      if (num >= 1000000) return Math.floor(num / 1000000);
      if (num >= 1000) return Math.floor(num / 1000);
      return Math.floor(num);
    };

    const timer = window.setInterval(() => {
      start += increment;
      if (start >= target) {
        element.textContent = `${formatNumber(target)}`;
        window.clearInterval(timer);
      } else {
        element.textContent = `${formatNumber(start)}`;
      }
    }, stepTime);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  counters.forEach(counter => observer.observe(counter));
}

function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach(item => observer.observe(item));
}

function initForm() {
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const nombre = formData.get('nombre')?.trim() || 'Cliente';
    const email = formData.get('email')?.trim() || '';
    const mensaje = formData.get('mensaje')?.trim() || '';

    if (!nombre || !email || !mensaje) {
      alert('Por favor completá todos los campos.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Por favor ingresá un email válido.');
      return;
    }

    const subject = encodeURIComponent(`Consulta web desde ${nombre}`);
    const body = encodeURIComponent(`Nombre: ${nombre}\nCorreo: ${email}\n\nMensaje:\n${mensaje}`);

    try {
      window.location.href = `mailto:${data.company.email}?subject=${subject}&body=${body}`;
    } catch (err) {
      console.error('Error al procesar formulario:', err);
    }
    setTimeout(() => form.reset(), 500);
  });
}

addStructuredData();
initHeader();
initReveal();
initCounters();
initForm();
