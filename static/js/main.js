import { iniciarChispas, lanzarExplosionChispas } from "./chispas.js";
import { GestorMensajes } from "./mensajes.js";

const escenaInicio = document.getElementById("escena-inicio");
const escenaMensajes = document.getElementById("escena-mensajes");
const escenaRamo = document.getElementById("escena-ramo");

const btnRegalo = document.getElementById("regalo");
const videoRamo = document.getElementById("video-ramo");
const btnRepetir = document.getElementById("repetir");

function cambiarEscena(actual, siguiente) {
    actual.classList.remove("activa");
    setTimeout(() => {
        siguiente.classList.add("activa");
    }, 400);
}

const gestorMensajes = new GestorMensajes(
    document.getElementById("mensaje-flotante"),
    document.getElementById("btn-siguiente"),
    () => {
        cambiarEscena(escenaMensajes, escenaRamo);
        videoRamo.currentTime = 0;
        videoRamo.play();
        lanzarExplosionChispas();
    }
);

btnRegalo.addEventListener("click", () => {
    btnRegalo.classList.add("abierto");
    lanzarExplosionChispas();
    setTimeout(() => {
        gestorMensajes.reiniciar();
        cambiarEscena(escenaInicio, escenaMensajes);
    }, 900);
});

btnRepetir.addEventListener("click", () => {
    videoRamo.pause();
    btnRegalo.classList.remove("abierto");
    cambiarEscena(escenaRamo, escenaInicio);
});

iniciarChispas();
