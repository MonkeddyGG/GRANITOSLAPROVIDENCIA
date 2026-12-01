document.addEventListener('DOMContentLoaded', () => {
    /* ========================================================================
       1. AÑO AUTOMÁTICO EN FOOTER
       ======================================================================== */
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    /* ========================================================================
       2. HEADER STICKY Y MENÚ MÓVIL RESPONSIVO
       ======================================================================== */
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const menuIcon = document.getElementById('menuIcon');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        updateActiveNav();
    });

    menuToggle.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', isOpen);
        menuIcon.className = isOpen ? 'ph ph-x' : 'ph ph-list';
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuIcon.className = 'ph ph-list';
        });
    });

    /* ========================================================================
       3. RESALTADO DE ENLACE ACTIVO SEGÚN SCROLL
       ======================================================================== */
    const sections = document.querySelectorAll('section[id]');

    function updateActiveNav() {
        const scrollPos = window.scrollY + 140;
        sections.forEach(sec => {
            const top = sec.offsetTop;
            const height = sec.offsetHeight;
            const id = sec.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    /* ========================================================================
       4. FILTRO DE GALERÍA POR ESPECIALIDAD
       ======================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                if (filter === 'all' || filter === category) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    /* ========================================================================
       5. LIGHTBOX AMPLIADOR DE GALERÍA
       ======================================================================== */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCat = document.getElementById('lightboxCat');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxClose = document.getElementById('lightboxClose');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const cat = item.querySelector('.cat-tag').textContent;
            const title = item.querySelector('h4').textContent;

            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightboxCat.textContent = cat;
            lightboxTitle.textContent = title;

            lightbox.classList.add('open');
            lightbox.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        });
    });

    function closeLightbox() {
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('open')) {
            closeLightbox();
        }
    });

    /* ========================================================================
       6. FORMULARIO DE COTIZACIÓN INTELIGENTE
       ======================================================================== */
    const quoteForm = document.getElementById('quoteForm');
    const formFeedback = document.getElementById('formFeedback');

    if (quoteForm) {
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('clientName').value.trim();
            const phone = document.getElementById('clientPhone').value.trim();
            const email = document.getElementById('clientEmail').value.trim();
            const location = document.getElementById('projectLocation').value.trim();
            const service = document.getElementById('serviceType').value;
            const area = document.getElementById('areaSqm').value.trim() || 'Por definir';
            const material = document.getElementById('stoneMaterial').value;
            const details = document.getElementById('projectDetails').value.trim();

            const summaryText =
                `Hola Granitos La Providencia Construcción y Diseño, solicito cotización:\n` +
                `• Cliente: ${name}\n` +
                `• Teléfono: ${phone}\n` +
                `• Correo: ${email}\n` +
                `• Ubicación: ${location}\n` +
                `• Servicio: ${service}\n` +
                `• Superficie aprox.: ${area} m²\n` +
                `• Material: ${material}\n` +
                `• Detalles: ${details}`;

            const encodedMsg = encodeURIComponent(summaryText);

            formFeedback.className = 'form-feedback success';
            formFeedback.innerHTML = `
        <strong>¡Solicitud generada con éxito, ${name}!</strong><br>
        Hemos estructurado tu requerimiento técnico para <em>${service}</em> (${area} m²). Puedes enviarlo directamente por nuestros canales oficiales o copiar el resumen:
        <div class="feedback-actions">
          <a href="https://www.instagram.com/glp_construccion_y_diseno/" target="_blank" rel="noopener noreferrer" class="feedback-btn">
            <i class="ph ph-instagram-logo"></i> Abrir Instagram Oficial
          </a>
          <button type="button" class="feedback-btn" id="copyQuoteBtn">
            <i class="ph ph-copy"></i> Copiar resumen técnico
          </button>
        </div>
      `;

            const copyBtn = document.getElementById('copyQuoteBtn');
            if (copyBtn) {
                copyBtn.addEventListener('click', () => {
                    navigator.clipboard.writeText(decodeURIComponent(encodedMsg)).then(() => {
                        copyBtn.innerHTML = '<i class="ph ph-check"></i> Resumen copiado';
                    });
                });
            }

            quoteForm.reset();
        });
    }

    /* ========================================================================
       7. ANIMACIÓN DE APARICIÓN SUAVE (INTERSECTION OBSERVER)
       ======================================================================== */
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
});