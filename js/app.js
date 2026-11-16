/**
 * CONTROLADOR DE INTERFAZ, NAVEGACIÓN, EFECTOS LIQUID GLASS LOCALIZADOS
 * Y ANIMACIONES DE INTRODUCCIÓN POR PÁGINA
 * Universidad de las Fuerzas Armadas ESPE — Estadística (NRC 36256)
 */

(function () {
    "use strict";

    // =========================================================================
    // 1. EFECTO LOCALIZADO LIQUID GLASS AL DESLIZAR EL MOUSE EN TARJETAS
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

                    // Micro-inclinación sutil y controlada (máximo 1.3 grados) solo en tarjetas principales
                    if (card.classList.contains("apple-card") || card.classList.contains("liquid-card")) {
                        const normX = (x / Math.max(rect.width, 1)) - 0.5;
                        const normY = (y / Math.max(rect.height, 1)) - 0.5;
                        const maxTilt = 1.3;
                        const rx = (-normY * maxTilt).toFixed(2);
                        const ry = (normX * maxTilt).toFixed(2);
                        card.style.setProperty("--rx", `${rx}deg`);
                        card.style.setProperty("--ry", `${ry}deg`);
                    }
                });
            }, { passive: true });

            card.addEventListener("pointerleave", () => {
                if (rafId) cancelAnimationFrame(rafId);
                card.style.setProperty("--spot-opacity", "0");
                card.style.setProperty("--rx", "0deg");
                card.style.setProperty("--ry", "0deg");
            }, { passive: true });
        });
    }

    // =========================================================================
    // 2. ANIMACIÓN DE CONTADORES NUMÉRICOS DE MOVILIDAD
    // =========================================================================
    function animateCounters(container) {
        const scope = container || document;
        const counters = scope.querySelectorAll("[data-count]");
        counters.forEach((el) => {
            const target = parseInt(el.getAttribute("data-count"), 10);
            if (isNaN(target)) return;
            const duration = 950;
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
    // 3. ANIMACIÓN DE INTRODUCCIÓN ESPECÍFICA SEGÚN LA PÁGINA VISITADA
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

        // Asignar retrasos escalonados a los bloques hijos (.intro-item)
        const items = viewEl.querySelectorAll(".intro-item");
        items.forEach((item, idx) => {
            item.style.setProperty("--delay", `${idx * 85}ms`);
        });

        // Reiniciar trazos vectoriales SVG de rutas de transporte
        const svgPaths = viewEl.querySelectorAll(".svg-route-draw");
        svgPaths.forEach((path) => {
            path.style.animation = "none";
            void path.offsetWidth;
            path.style.animation = "";
        });

        // Forzar reflow y aplicar la animación de introducción correspondiente a la página
        void viewEl.offsetWidth;
        viewEl.classList.add("page-intro-" + pageId);

        // Animar contadores si existen en la vista o en el hero
        if (pageId === "indice") {
            animateCounters(document.getElementById("hero"));
        }
        animateCounters(viewEl);
    }

    // =========================================================================
    // 4. NAVEGACIÓN ENTRE PÁGINAS (ÍNDICE, PARCIAL 1, PARCIAL 2, PARCIAL 3)
    // =========================================================================
    window.goToPage = function (pageId, skipScroll) {
        const pages = ["indice", "parcial-1", "parcial-2", "parcial-3"];

        pages.forEach((p) => {
            const el = document.getElementById("view-" + p);
            if (el) {
                if (p === pageId) {
                    el.classList.remove("hidden");
                } else {
                    el.classList.add("hidden");
                }
            }
        });

        // Actualizar botones de navegación de escritorio y móvil
        const navMap = {
            "indice": ["nav-btn-indice", "mob-btn-indice"],
            "parcial-1": ["nav-btn-p1", "mob-btn-p1"],
            "parcial-2": ["nav-btn-p2", "mob-btn-p2"],
            "parcial-3": ["nav-btn-p3", "mob-btn-p3"]
        };

        const inactiveDesktop = "px-3.5 py-2 rounded-xl text-slate-700 hover:text-slate-950 hover:bg-white/70 transition-all flex items-center gap-1.5 text-xs font-semibold";
        const activeDesktop = "px-3.5 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all tab-active";

        const inactiveMobile = "flex-1 py-2 px-2 rounded-xl text-slate-700 hover:bg-white/60 transition-all flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold";
        const activeMobile = "flex-1 py-2 px-2 rounded-xl font-bold text-[11px] flex flex-col items-center justify-center gap-0.5 transition-all tab-active";

        Object.keys(navMap).forEach((key) => {
            const [deskId, mobId] = navMap[key];
            const deskEl = document.getElementById(deskId);
            const mobEl = document.getElementById(mobId);
            const isCurrent = key === pageId;
            if (deskEl) deskEl.className = isCurrent ? activeDesktop : inactiveDesktop;
            if (mobEl) mobEl.className = isCurrent ? activeMobile : inactiveMobile;
        });

        // Sincronizar atmósfera del shader WebGL de océano con la página visitada
        if (window.OceanSceneController) {
            window.OceanSceneController.setSceneForPage(pageId);
        }

        // Ejecutar animación de introducción específica de la página
        triggerPageIntroAnimation(pageId);

        // Desplazamiento suave hacia la vista activa
        if (!skipScroll) {
            const targetEl = pageId === "indice" ? document.getElementById("hero") : document.getElementById("view-" + pageId);
            if (targetEl) {
                targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        }

        if (history.pushState) {
            history.pushState(null, null, "#" + pageId);
        }

        if (window.lucide) {
            window.lucide.createIcons();
        }
    };

    // =========================================================================
    // 5. PESTAÑAS DE PROYECTOS INDIVIDUALES (5 INVESTIGADORES)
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
                    tab.className = "student-tab px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm whitespace-nowrap transition-all duration-200 bg-white/75 border border-slate-200/90 text-slate-700 hover:bg-white flex items-center gap-1.5";
                }
            }
        });
        if (window.lucide) {
            window.lucide.createIcons();
        }
    };

    // =========================================================================
    // 6. MODAL DE VISUALIZACIÓN DE DOCUMENTOS PDF Y PANTALLA COMPLETA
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

    // =========================================================================
    // 7. INICIALIZACIÓN AL CARGAR EL DOM
    // =========================================================================
    window.addEventListener("DOMContentLoaded", () => {
        if (window.lucide) {
            window.lucide.createIcons();
        }

        initLocalizedLiquidCards();

        const hash = window.location.hash.replace("#", "");
        if (hash === "parcial-1" || hash === "videos" || hash === "informe-grupal" || hash === "proyectos-individuales") {
            window.goToPage("parcial-1", true);
            if (hash !== "parcial-1") {
                setTimeout(() => {
                    const target = document.getElementById(hash);
                    if (target) target.scrollIntoView({ behavior: "smooth" });
                }, 220);
            }
        } else if (hash === "parcial-2" || hash === "p2-muestra" || hash === "p2-individuales") {
            window.goToPage("parcial-2", true);
        } else if (hash === "parcial-3") {
            window.goToPage("parcial-3", true);
        } else {
            window.goToPage("indice", true);
        }
    });
})();
