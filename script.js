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