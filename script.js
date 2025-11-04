// Mostrar animaciones al hacer scroll
const secciones = document.querySelectorAll("section");

function mostrarSecciones() {
    const altura = window.innerHeight / 1.3;
    secciones.forEach(sec => {
        const pos = sec.getBoundingClientRect().top;
        if (pos < altura) {
            sec.classList.add("visible");
        }
    });
}
window.addEventListener("scroll", mostrarSecciones);
mostrarSecciones();

// Scroll suave
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        const destino = document.querySelector(link.getAttribute("href"));
        destino.scrollIntoView({ behavior: "smooth" });
    });
});

// Formulario
const form = document.querySelector("form");
if (form) {
    form.addEventListener("submit", e => {
        e.preventDefault();
        alert("¡Gracias por tu mensaje! 💪 Santiago se pondrá en contacto contigo pronto.");
        form.reset();
    });
}

