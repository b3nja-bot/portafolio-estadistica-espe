/**
 * CONTROLADOR DE PÁGINAS INDEPENDIENTES, GALERÍA DE TRANSPORTE Y EFECTOS LIQUID GLASS
 * Universidad de las Fuerzas Armadas ESPE — Estadística (NRC 36256)
 */

(function () {
    "use strict";

    // =========================================================================
    // 1. ILUMINACIÓN REFRACTIVA LOCALIZADA EN TARJETAS
    // =========================================================================
    function initLocalizedLiquidCards() {
        const cards = document.querySelectorAll(".apple-card, .liquid-card, .liquid-subcard");

        cards.forEach((card) => {
            let rafId = 0;

            card.addEventListener("pointermove", (e) => {
                if (rafId) cancelAnimationFrame(rafId);
                rafId = requestAnimationFrame(() => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;

                    card.style.setProperty("--mx", `${x.toFixed(1)}px`);
                    card.style.setProperty("--my", `${y.toFixed(1)}px`);
                    card.style.setProperty("--spot-opacity", "1");
                });
            }, { passive: true });

            card.addEventListener("pointerleave", () => {
                if (rafId) cancelAnimationFrame(rafId);
                card.style.setProperty("--spot-opacity", "0");
            }, { passive: true });
        });
    }

    // =========================================================================
    // 2. GALERÍA FOTOGRÁFICA DE MEDIOS DE TRANSPORTE EN EL HERO
    // =========================================================================
    const HERO_SLIDES = [
        {
            tag: "Infraestructura Vial Costera",
            title: "Corredores y Viaductos de Movilidad",
            stat: "90% Submuestra Vial Activa (n = 90)"
        },
        {
            tag: "Transporte Público e Intercantonal",
            title: "Unidades de Transporte Estudiantil",
            stat: "Factor Económico Promedio: 74.48%"
        },
        {
            tag: "Flujo Vehicular Urbano",
            title: "Parque Automotor y Desplazamiento Diario",
            stat: "Índice de Recomendación: 60.44 / 100"
        }
    ];

    let currentHeroSlide = 0;
    let heroSlideTimer = null;

    window.selectHeroSlide = function (index) {
        currentHeroSlide = ((index % HERO_SLIDES.length) + HERO_SLIDES.length) % HERO_SLIDES.length;
        const imgs = document.querySelectorAll(".hero-slide-img");
        const dots = document.querySelectorAll(".hero-slide-dot");
        const tagEl = document.getElementById("hero-slide-tag");
        const titleEl = document.getElementById("hero-slide-title");
        const statEl = document.getElementById("hero-slide-stat");

        imgs.forEach((img, i) => img.classList.toggle("active", i === currentHeroSlide));
        dots.forEach((dot, i) => {
            if (i === currentHeroSlide) {
                dot.className = "hero-slide-dot w-6 h-1.5 rounded-full bg-emerald-400 transition-all";
            } else {
                dot.className = "hero-slide-dot w-2 h-1.5 rounded-full bg-white/45 hover:bg-white/80 transition-all";
            }
        });

        const meta = HERO_SLIDES[currentHeroSlide];
        if (tagEl) tagEl.textContent = meta.tag;
        if (titleEl) titleEl.textContent = meta.title;
        if (statEl) statEl.textContent = meta.stat;
    };

    window.nextHeroSlide = function () {
        window.selectHeroSlide(currentHeroSlide + 1);
    };

    function initHeroCarousel() {
        if (heroSlideTimer) clearInterval(heroSlideTimer);
        heroSlideTimer = setInterval(() => {
            window.nextHeroSlide();
        }, 5200);
    }

    // =========================================================================
    // 3. ANIMACIÓN DE CONTADORES NUMÉRICOS
    // =========================================================================
    function animateCounters(container) {
        const scope = container || document;
        const counters = scope.querySelectorAll("[data-count]");
        counters.forEach((el) => {
            const target = parseInt(el.getAttribute("data-count"), 10);
            if (isNaN(target)) return;
            const duration = 850;
            const start = performance.now();

            const step = (now) => {
                const progress = Math.min(1, (now - start) / duration);
                const eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = Math.round(target * eased);
                if (progress < 1) {
                    requestAnimationFrame(step);
                } else {
                    el.textContent = target;
                }
            };
            requestAnimationFrame(step);
        });
    }

    // =========================================================================
    // 4. ANIMACIÓN DE INTRODUCCIÓN ESPECÍFICA SEGÚN LA PÁGINA VISITADA
    // =========================================================================
    function triggerPageIntroAnimation(pageId) {
        const viewEl = document.getElementById("view-" + pageId);
        if (!viewEl) return;

        const introClasses = [
            "page-intro-indice",
            "page-intro-parcial-1",
            "page-intro-parcial-2",
            "page-intro-parcial-3"
        ];
        viewEl.classList.remove(...introClasses);

        const items = viewEl.querySelectorAll(".intro-item");
        items.forEach((item, idx) => {
            item.style.setProperty("--delay", `${idx * 75}ms`);
        });

        const svgPaths = viewEl.querySelectorAll(".svg-route-draw");
        svgPaths.forEach((path) => {
            path.style.animation = "none";
            void path.offsetWidth;
            path.style.animation = "";
        });

        void viewEl.offsetWidth;
        viewEl.classList.add("page-intro-" + pageId);
        animateCounters(viewEl);
    }

    // =========================================================================
    // 5. CAMBIO DE PÁGINA COMPLETO (OCULTA HERO EN PARCIALES Y VA AL TOPE)
    // =========================================================================
    window.goToPage = function (pageId, skipHistory) {
        const pages = ["indice", "parcial-1", "parcial-2", "parcial-3"];
        const validPage = pages.includes(pageId) ? pageId : "indice";

        pages.forEach((p) => {
            const el = document.getElementById("view-" + p);
            if (el) {
                if (p === validPage) {
                    el.classList.remove("hidden");
                } else {
                    el.classList.add("hidden");
                }
            }
        });

        const navMap = {
            "indice": ["nav-btn-indice", "mob-btn-indice"],
            "parcial-1": ["nav-btn-p1", "mob-btn-p1"],
            "parcial-2": ["nav-btn-p2", "mob-btn-p2"],
            "parcial-3": ["nav-btn-p3", "mob-btn-p3"]
        };

        const inactiveDesktop = "px-3.5 py-2 rounded-xl text-slate-800 hover:text-slate-950 hover:bg-white/75 transition-all flex items-center gap-1.5 text-xs font-semibold";
        const activeDesktop = "px-3.5 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all tab-active";

        const inactiveMobile = "flex-1 py-2 px-2 rounded-xl text-slate-800 hover:bg-white/60 transition-all flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold";
        const activeMobile = "flex-1 py-2 px-2 rounded-xl font-bold text-[11px] flex flex-col items-center justify-center gap-0.5 transition-all tab-active";

        Object.keys(navMap).forEach((key) => {
            const [deskId, mobId] = navMap[key];
            const deskEl = document.getElementById(deskId);
            const mobEl = document.getElementById(mobId);
            const isCurrent = key === validPage;
            if (deskEl) deskEl.className = isCurrent ? activeDesktop : inactiveDesktop;
            if (mobEl) mobEl.className = isCurrent ? activeMobile : inactiveMobile;
        });

        window.scrollTo({ top: 0, behavior: "instant" });

        triggerPageIntroAnimation(validPage);

        if (!skipHistory && history.pushState) {
            history.pushState({ page: validPage }, "", "#" + validPage);
        }

        if (window.lucide) {
            window.lucide.createIcons();
        }
    };

    // =========================================================================
    // 6. PESTAÑAS DE PROYECTOS INDIVIDUALES (5 INVESTIGADORES)
    // =========================================================================
    window.selectStudent = function (id) {
        const students = ["benjamin", "esteban", "ian", "isaac", "jeremy"];
        students.forEach((s) => {
            const content = document.getElementById("content-" + s);
            const tab = document.getElementById("tab-" + s);
            if (content && tab) {
                if (s === id) {
                    content.classList.remove("hidden", "student-panel-enter");
                    void content.offsetWidth;
                    content.classList.add("student-panel-enter");
                    tab.className = "student-tab px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all duration-200 tab-active flex items-center gap-1.5";
                } else {
                    content.classList.add("hidden");
                    tab.className = "student-tab px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm whitespace-nowrap transition-all duration-200 bg-white/75 border border-white/90 text-slate-800 hover:bg-white flex items-center gap-1.5";
                }
            }
        });
        if (window.lucide) {
            window.lucide.createIcons();
        }
    };

    window.selectStudentP2 = function (id) {
        const students = ["benjamin", "esteban", "ian", "isaac", "jeremy"];
        students.forEach((s) => {
            const content = document.getElementById("p2-content-" + s);
            const tab = document.getElementById("p2-tab-" + s);
            if (content && tab) {
                if (s === id) {
                    content.classList.remove("hidden", "student-panel-enter");
                    void content.offsetWidth;
                    content.classList.add("student-panel-enter");
                    tab.className = "student-tab px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all duration-200 tab-active flex items-center gap-1.5";
                } else {
                    content.classList.add("hidden");
                    tab.className = "student-tab px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm whitespace-nowrap transition-all duration-200 bg-white/75 border border-white/90 text-slate-800 hover:bg-white flex items-center gap-1.5";
                }
            }
        });
        if (window.lucide) {
            window.lucide.createIcons();
        }
    };

    // =========================================================================
    // 7. MODAL DE VISUALIZACIÓN DE DOCUMENTOS PDF Y PANTALLA COMPLETA
    // =========================================================================
    window.openModalPdf = function (url, title) {
        const modal = document.getElementById("pdf-modal");
        const iframe = document.getElementById("modal-iframe");
        const titleEl = document.getElementById("modal-title");
        const downloadLink = document.getElementById("modal-download");

        if (!modal || !iframe) return;
        if (titleEl) titleEl.textContent = title;
        if (downloadLink) downloadLink.href = url;
        iframe.src = url;
        modal.classList.remove("hidden");
        document.body.style.overflow = "hidden";
        if (window.lucide) {
            window.lucide.createIcons();
        }
    };

    window.selectStudentP2 = function (id) {
        const students = ["benjamin", "esteban", "ian", "isaac", "jeremy"];
        students.forEach((s) => {
            const content = document.getElementById("p2-content-" + s);
            const tab = document.getElementById("p2-tab-" + s);
            if (content && tab) {
                if (s === id) {
                    content.classList.remove("hidden", "student-panel-enter");
                    void content.offsetWidth;
                    content.classList.add("student-panel-enter");
                    tab.className = "student-tab px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all duration-200 tab-active flex items-center gap-1.5";
                } else {
                    content.classList.add("hidden");
                    tab.className = "student-tab px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm whitespace-nowrap transition-all duration-200 bg-white/75 border border-white/90 text-slate-800 hover:bg-white flex items-center gap-1.5";
                }
            }
        });
        if (window.lucide) {
            window.lucide.createIcons();
        }
    };

    window.closeModalPdf = function () {
        const modal = document.getElementById("pdf-modal");
        const iframe = document.getElementById("modal-iframe");
        if (!modal || !iframe) return;
        iframe.src = "";
        modal.classList.add("hidden");
        document.body.style.overflow = "auto";
    };

    window.toggleFullscreenIframe = function (id) {
        const el = document.getElementById(id);
        if (!el) return;
        if (el.requestFullscreen) {
            el.requestFullscreen();
        } else if (el.webkitRequestFullscreen) {
            el.webkitRequestFullscreen();
        }
    };

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") window.closeModalPdf();
    });

    window.addEventListener("popstate", () => {
        const hash = window.location.hash.replace("#", "");
        window.goToPage(hash || "indice", true);
    });

    // =========================================================================
    // 8. INICIALIZACIÓN
    // =========================================================================
    window.addEventListener("DOMContentLoaded", () => {
        if (window.lucide) {
            window.lucide.createIcons();
        }

        initLocalizedLiquidCards();
        initHeroCarousel();

        const hash = window.location.hash.replace("#", "");
        if (hash === "parcial-1" || hash === "videos" || hash === "informe-grupal" || hash === "proyectos-individuales") {
            window.goToPage("parcial-1", true);
            if (hash !== "parcial-1") {
                setTimeout(() => {
                    const target = document.getElementById(hash);
                    if (target) target.scrollIntoView({ behavior: "smooth" });
                }, 150);
            }
        } else if (hash === "parcial-2" || hash === "p2-muestra" || hash === "p2-individuales" || hash === "p2-videos") {
            window.goToPage("parcial-2", true);
        } else if (hash === "parcial-3") {
            window.goToPage("parcial-3", true);
        } else {
            window.goToPage("indice", true);
        }
    });
})();
