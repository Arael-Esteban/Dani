export const MENSAJES = [
  "Sé que no le gustan mucho los regalos por compromiso  ",
  "Pero desde que me mostraste ese reel de Instagram quería hacerte algo así mi vidaa",
  "Así que tómelo como un regalito mío común y corriente, la fecha solo fue oportuna :-)",
  "Hice estas flores con mucho cariño pensando en ti mi amorr <3"
];

export class GestorMensajes {
    constructor(elementoTexto, botonSiguiente, alTerminar) {
        this.texto = elementoTexto;
        this.boton = botonSiguiente;
        this.alTerminar = alTerminar;
        this.indice = 0;

        this.boton.addEventListener("click", () => this.avanzar());
    }

    reiniciar() {
        this.indice = 0;
        this.texto.textContent = MENSAJES[0];
        this.texto.classList.remove("fuera");
        this.boton.textContent = "Continuar";
    }

    avanzar() {
        this.indice++;
        if (this.indice < MENSAJES.length) {
            this.texto.classList.add("fuera");
            setTimeout(() => {
                this.texto.textContent = MENSAJES[this.indice];
                this.texto.classList.remove("fuera");
                this.boton.textContent = (this.indice === MENSAJES.length - 1)
                    ? "Ver tu sorpresa ✨"
                    : "Continuar";
            }, 400);
        } else {
            this.alTerminar();
        }
    }
}
