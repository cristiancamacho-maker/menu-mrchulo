// Espera a que todo el contenido de la página esté listo
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // ANIMACIONES AL DESPLAZARSE
    // ==========================================

    const elementosAnimados = document.querySelectorAll(
        ".tarjeta-menu, .titulo-seccion, .contenedor-botones"
    );

    const observador = new IntersectionObserver(
        function (entradas) {
            entradas.forEach(function (entrada) {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visible");
                }
            });
        },
        {
            threshold: 0.15
        }
    );

    elementosAnimados.forEach(function (elemento) {
        elemento.classList.add("animar");
        observador.observe(elemento);
    });

    // ==========================================
    // MODAL PARA VER LAS IMÁGENES EN GRANDE
    // ==========================================

    const imagenesMenu = document.querySelectorAll(".imagen-menu");

    const modal = document.createElement("div");
    modal.classList.add("modal-imagen");

    modal.innerHTML = `
        <button class="cerrar-modal" aria-label="Cerrar imagen">
            &times;
        </button>

        <img
            class="imagen-ampliada"
            src=""
            alt="Menú ampliado"
        >
    `;

    document.body.appendChild(modal);

    const imagenAmpliada = modal.querySelector(".imagen-ampliada");
    const botonCerrar = modal.querySelector(".cerrar-modal");

    imagenesMenu.forEach(function (imagen) {
        imagen.addEventListener("click", function () {
            imagenAmpliada.src = imagen.src;
            imagenAmpliada.alt = imagen.alt;

            modal.classList.add("activo");
            document.body.classList.add("sin-scroll");
        });
    });

    function cerrarModal() {
        modal.classList.remove("activo");
        document.body.classList.remove("sin-scroll");
    }

    botonCerrar.addEventListener("click", cerrarModal);

    modal.addEventListener("click", function (evento) {
        if (evento.target === modal) {
            cerrarModal();
        }
    });

    document.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape") {
            cerrarModal();
        }
    });

    // ==========================================
    // BOTÓN PARA REGRESAR AL INICIO
    // ==========================================

    const botonInicio = document.createElement("button");

    botonInicio.classList.add("boton-inicio");
    botonInicio.setAttribute("aria-label", "Regresar al inicio");

    botonInicio.innerHTML = `
        <i class="fa-solid fa-arrow-up"></i>
    `;

    document.body.appendChild(botonInicio);

    window.addEventListener("scroll", function () {
        if (window.scrollY > 500) {
            botonInicio.classList.add("mostrar");
        } else {
            botonInicio.classList.remove("mostrar");
        }
    });

    botonInicio.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

});