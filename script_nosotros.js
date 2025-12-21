// script_nosotros.js
// Calcula dinámicamente la altura del header y actualiza la variable
// CSS `--site-header-height` para evitar que el header fijo tape secciones.

function initHeaderOffset() {
	function updateHeaderHeight() {
		const header = document.querySelector('header') || document.getElementById('header');
		const root = document.documentElement;
		if (!header || !root) return;
		const rect = header.getBoundingClientRect();
		const height = Math.ceil(rect.height);
		// Actualiza la variable CSS global
		root.style.setProperty('--site-header-height', `${height}px`);
		// También aplica inline a las secciones para compatibilidad
		document.querySelectorAll('section[id]').forEach(s => {
			s.style.scrollMarginTop = `${height}px`;
		});
	}

	// Actualiza en varios eventos que pueden cambiar la altura del header
	document.addEventListener('DOMContentLoaded', updateHeaderHeight);
	window.addEventListener('load', updateHeaderHeight);
	window.addEventListener('resize', updateHeaderHeight, { passive: true });

	// Observador para cambios de tamaño del header (p. ej. contenido dinámico)
	if (window.ResizeObserver) {
		const headerEl = document.querySelector('header') || document.getElementById('header');
		if (headerEl) {
			const ro = new ResizeObserver(updateHeaderHeight);
			ro.observe(headerEl);
		}
	}

	// Ejecutar inmediatamente por si el DOM ya está listo
	updateHeaderHeight();
}

// Inicializar la utilidad
initHeaderOffset();

const nav = document.querySelector("#nav");
const abrir = document.querySelector("#abrir");
const cerrar = document.querySelector("#cerrar");

abrir.addEventListener("click", () => {
    nav.classList.add("visible");
});

cerrar.addEventListener("click", () => {
    nav.classList.remove("visible");
});

// Cerrar al tocar fuera
window.addEventListener("click", (e) => {
    if (nav.classList.contains("visible") && !nav.contains(e.target) && !abrir.contains(e.target)) {
        nav.classList.remove("visible");
    }
});