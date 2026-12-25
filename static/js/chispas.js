const canvas = document.getElementById("chispas");
const ctx = canvas.getContext("2d");
let particulas = [];

function ajustarCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function crearParticula(x, y, explosion = false) {
    const angulo = Math.random() * Math.PI * 2;
    const velocidad = explosion ? (Math.random() * 4 + 1.5) : (Math.random() * 0.6 + 0.2);
    return {
        x: x ?? Math.random() * canvas.width,
        y: y ?? Math.random() * canvas.height,
        vx: Math.cos(angulo) * velocidad,
        vy: explosion ? Math.sin(angulo) * velocidad - 1 : -velocidad,
        radio: Math.random() * 2.2 + 0.8,
        vida: 1,
        decay: explosion ? (Math.random() * 0.02 + 0.01) : (Math.random() * 0.005 + 0.002)
    };
}

export function lanzarExplosionChispas() {
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    for (let i = 0; i < 65; i++) {
        particulas.push(crearParticula(cx, cy, true));
    }
}

export function iniciarChispas() {
    window.addEventListener("resize", ajustarCanvas);
    ajustarCanvas();

    function animar() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (particulas.length < 45) {
            particulas.push(crearParticula());
        }
        for (let i = particulas.length - 1; i >= 0; i--) {
            const p = particulas[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vida -= p.decay;
            if (p.vida <= 0) {
                particulas.splice(i, 1);
                continue;
            }
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radio, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(242, 200, 121, ${p.vida})`;
            ctx.shadowBlur = 8;
            ctx.shadowColor = "#f2c879";
            ctx.fill();
        }
        requestAnimationFrame(animar);
    }

    animar();
}
