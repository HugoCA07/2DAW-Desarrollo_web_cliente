"use strict";

// ==========================================
// EVENTOS DE RATÓN (MOUSE)
// ==========================================

const btn = document.querySelector("#miBoton");
const caja = document.querySelector("#miCaja");

// click: Al hacer clic izquierdo con el ratón
btn.addEventListener("click", (e) => {
    console.log("Clic en coordenadas:", e.clientX, e.clientY);
});

// mouseenter: Cuando el puntero entra en el elemento
caja.addEventListener("mouseenter", () => {
    caja.style.backgroundColor = "lightblue";
});

// mouseleave: Cuando el puntero sale del elemento
caja.style.backgroundColor = "white";
caja.addEventListener("mouseleave", () => {});

// contextmenu: Al hacer clic derecho (bloquea el menú por defecto)
document.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    console.log("Menú contextual personalizado");
});

// ==========================================
// EVENTOS DE TECLADO (KEYBOARD)
// ==========================================

// keydown: Al pulsar una tecla (detecta atajos y teclas especiales)
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        console.log("Cerrando ventana modal...");
    }
    if (e.ctrlKey && e.key === "s") {
        e.preventDefault(); // Evita que el navegador intente guardar la página
        console.log("Guardado rápido ejecutado");
    }
});

// ==========================================
// EVENTOS DE FORMULARIOS E INPUTS
// ==========================================

const form = document.querySelector("#miForm");
const input = document.querySelector("#miInput");

// submit: Al enviar el formulario (evita la recarga nativa de la página)
form.addEventListener("submit", (e) => {
    e.preventDefault();
    console.log("Formulario procesado con JS");
});

// input: Se activa en tiempo real cada vez que cambia el valor del texto
input.addEventListener("input", (e) => {
    console.log("Texto actual:", e.target.value);
});

// blur: Se dispara cuando el usuario sale del input (pierde el foco)
input.addEventListener("blur", () => {
    console.log("Validando campo tras salir de él...");
});

// ==========================================
// EVENTOS DE VENTANA Y DOCUMENTO (WINDOW / DOM)
// ==========================================

// DOMContentLoaded: El HTML se cargó por completo y el DOM está listo
document.addEventListener("DOMContentLoaded", () => {
    console.log("El DOM está listo para ser manipulado");
});

// scroll: Se dispara al desplazarse por la pantalla
window.addEventListener("scroll", () => {
    console.log("Posición del scroll vertical:", window.scrollY);
});

// resize: Se dispara al cambiar el tamaño de la ventana del navegador
window.addEventListener("resize", () => {
    console.log("Nuevo ancho de pantalla:", window.innerWidth);
});

// ==========================================
// EVENTOS DE PUNTERO (POINTER - MOUSE/TOUCH/STYLUS)
// ==========================================

const zonaTactil = document.querySelector("#zona");

// pointerdown: Sustituto moderno y unificado para mousedown y touchstart
zonaTactil.addEventListener("pointerdown", (e) => {
    console.log("Dispositivo que originó el toque:", e.pointerType); // 'mouse', 'touch' o 'pen'
});

// ==========================================
// ANIMACIONES, TRANSICIONES Y MULTIMEDIA
// ==========================================

const video = document.querySelector("video");
const alerta = document.querySelector(".alerta");

// ended: Cuando un archivo de vídeo o audio llega a su fin
video.addEventListener("ended", () => {
    console.log("El vídeo ha terminado");
});

// transitionend: Se ejecuta cuando termina una transición de CSS
alerta.addEventListener("transitionend", () => {
    console.log("La animación/transición CSS ha finalizado");
});

// ==========================================
// OPCIONES AVANZADAS DE CONFIGURACIÓN (OPCIONAL)
// ==========================================

// once: true -> El listener se elimina automáticamente tras ejecutarse la primera vez
btn.addEventListener(
    "click",
    () => {
        console.log("Este mensaje solo saldrá en el primer clic");
    },
    { once: true },
);
