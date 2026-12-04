var canvas = document.getElementById("juego");
var ctx = canvas.getContext("2d");

var vidas = 3;
var puntos = 0;
var tiempo = 60;
var nivel = 1;

var jugando = false;
var pausado = false;
var intervalo;
var animacion;

var teclas = {};

var jugador = {
    x: 50,
    y: 400,
    ancho: 35,
    alto: 40,
    velocidadX: 0,
    velocidadY: 0,
    saltando: false
};

var niveles = [
    {
        nombre: "Parque Natural",
        tipo: "parque",
        gotas: [
            {x: 150, y: 400},
            {x: 300, y: 320},
            {x: 500, y: 400},
            {x: 700, y: 300}
        ],
        estrellas: [
            {x: 400, y: 250},
            {x: 800, y: 400}
        ],
        obstaculos: [
            {x: 250, y: 455, ancho: 40, alto: 20},
            {x: 600, y: 455, ancho: 40, alto: 20}
        ],
        plataformas: [
            {x: 0, y: 475, ancho: 900, alto: 25},
            {x: 200, y: 380, ancho: 120, alto: 15},
            {x: 400, y: 300, ancho: 120, alto: 15},
            {x: 650, y: 380, ancho: 130, alto: 15}
        ]
    },
    {
        nombre: "Ciudad",
        tipo: "ciudad",
        gotas: [
            {x: 120, y: 400},
            {x: 300, y: 300},
            {x: 500, y: 400},
            {x: 750, y: 300}
        ],
        estrellas: [
            {x: 400, y: 220},
            {x: 820, y: 400}
        ],
        obstaculos: [
            {x: 220, y: 455, ancho: 45, alto: 20},
            {x: 550, y: 455, ancho: 45, alto: 20}
        ],
        plataformas: [
            {x: 0, y: 475, ancho: 900, alto: 25},
            {x: 180, y: 370, ancho: 130, alto: 15},
            {x: 370, y: 280, ancho: 130, alto: 15},
            {x: 650, y: 370, ancho: 140, alto: 15}
        ]
    },
    {
        nombre: "Montaña Nevada",
        tipo: "montaña",
        gotas: [
            {x: 120, y: 400},
            {x: 280, y: 320},
            {x: 450, y: 230},
            {x: 650, y: 320},
            {x: 820, y: 400}
        ],
        estrellas: [
            {x: 350, y: 200},
            {x: 700, y: 220}
        ],
        obstaculos: [
            {x: 180, y: 455, ancho: 45, alto: 20},
            {x: 420, y: 455, ancho: 45, alto: 20},
            {x: 700, y: 455, ancho: 45, alto: 20}
        ],
        plataformas: [
            {x: 0, y: 475, ancho: 900, alto: 25},
            {x: 130, y: 370, ancho: 120, alto: 15},
            {x: 300, y: 290, ancho: 130, alto: 15},
            {x: 500, y: 370, ancho: 120, alto: 15},
            {x: 700, y: 280, ancho: 130, alto: 15}
        ]
    }
];

var gotas = [];
var estrellas = [];
var obstaculos = [];
var plataformas = [];

function cargarNivel() {
    var mapa = niveles[nivel - 1];

    gotas = [];
    estrellas = [];
    obstaculos = [];
    plataformas = [];

    for (var i = 0; i < mapa.gotas.length; i++) {
        gotas.push({
            x: mapa.gotas[i].x,
            y: mapa.gotas[i].y,
            recogida: false
        });
    }

    for (var i = 0; i < mapa.estrellas.length; i++) {
        estrellas.push({
            x: mapa.estrellas[i].x,
            y: mapa.estrellas[i].y,
            recogida: false
        });
    }

    for (var i = 0; i < mapa.obstaculos.length; i++) {
        obstaculos.push(mapa.obstaculos[i]);
    }

    for (var i = 0; i < mapa.plataformas.length; i++) {
        plataformas.push(mapa.plataformas[i]);
    }

    jugador.x = 50;
    jugador.y = 400;
    jugador.velocidadX = 0;
    jugador.velocidadY = 0;

    document.getElementById("nivel").textContent = nivel;
    document.getElementById("mensaje").textContent =
        "Nivel " + nivel + ": " + mapa.nombre;
}

function actualizarDatos() {
    document.getElementById("vidas").textContent = vidas;
    document.getElementById("puntos").textContent = puntos;
    document.getElementById("tiempo").textContent = tiempo;
    document.getElementById("nivel").textContent = nivel;
}

function dibujarFondo() {
    var mapa = niveles[nivel - 1];

    if (mapa.tipo == "parque") {
        ctx.fillStyle = "#a5d6a7";
        ctx.fillRect(0, 0, 900, 500);

        ctx.fillStyle = "#66bb6a";
        ctx.fillRect(0, 440, 900, 60);

        for (var i = 0; i < 7; i++) {
            ctx.fillStyle = "#795548";
            ctx.fillRect(70 + i * 120, 170, 20, 100);

            ctx.fillStyle = "#2e7d32";
            ctx.beginPath();
            ctx.arc(80 + i * 120, 160, 45, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    else if (mapa.tipo == "ciudad") {
        ctx.fillStyle = "#b3e5fc";
        ctx.fillRect(0, 0, 900, 500);

        for (var i = 0; i < 6; i++) {
            ctx.fillStyle = "#78909c";
            ctx.fillRect(i * 160, 200, 120, 275);

            ctx.fillStyle = "#fff59d";

            for (var j = 0; j < 3; j++) {
                ctx.fillRect(i * 160 + 20, 225 + j * 60, 25, 30);
                ctx.fillRect(i * 160 + 70, 225 + j * 60, 25, 30);
            }
        }

        ctx.fillStyle = "#455a64";
        ctx.fillRect(0, 455, 900, 45);
    }

    else if (mapa.tipo == "montaña") {
        ctx.fillStyle = "#bbdefb";
        ctx.fillRect(0, 0, 900, 500);

        ctx.fillStyle = "#ffeb3b";
        ctx.beginPath();
        ctx.arc(780, 80, 40, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#78909c";
        ctx.beginPath();
        ctx.moveTo(0, 350);
        ctx.lineTo(180, 100);
        ctx.lineTo(350, 350);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(250, 350);
        ctx.lineTo(500, 80);
        ctx.lineTo(750, 350);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(600, 350);
        ctx.lineTo(800, 140);
        ctx.lineTo(900, 300);
        ctx.fill();

        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.moveTo(180, 100);
        ctx.lineTo(130, 170);
        ctx.lineTo(180, 150);
        ctx.lineTo(220, 180);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(500, 80);
        ctx.lineTo(440, 160);
        ctx.lineTo(500, 135);
        ctx.lineTo(550, 160);
        ctx.fill();

        ctx.fillStyle = "#eceff1";
        ctx.fillRect(0, 440, 900, 60);

        for (var i = 0; i < 5; i++) {
            ctx.fillStyle = "#795548";
            ctx.fillRect(80 + i * 170, 370, 15, 70);

            ctx.fillStyle = "#1b5e20";
            ctx.beginPath();
            ctx.moveTo(45 + i * 170, 390);
            ctx.lineTo(87 + i * 170, 300);
            ctx.lineTo(130 + i * 170, 390);
            ctx.fill();
        }
    }
}

function dibujarPlataformas() {
    var mapa = niveles[nivel - 1];

    if (mapa.tipo == "parque") {
        ctx.fillStyle = "#795548";
    } else if (mapa.tipo == "ciudad") {
        ctx.fillStyle = "#607d8b";
    } else if (mapa.tipo == "montaña") {
        ctx.fillStyle = "#90a4ae";
    } else {
        ctx.fillStyle = "#8d6e63";
    }

    for (var i = 0; i < plataformas.length; i++) {
        ctx.fillRect(
            plataformas[i].x,
            plataformas[i].y,
            plataformas[i].ancho,
            plataformas[i].alto
        );

        if (mapa.tipo == "montaña") {
            ctx.fillStyle = "white";
        } else {
            ctx.fillStyle = "#a5d6a7";
        }

        ctx.fillRect(
            plataformas[i].x,
            plataformas[i].y,
            plataformas[i].ancho,
            5
        );

        if (mapa.tipo == "ciudad") {
            ctx.fillStyle = "#90a4ae";
        } else if (mapa.tipo == "rio") {
            ctx.fillStyle = "#8d6e63";
        } else if (mapa.tipo == "montaña") {
            ctx.fillStyle = "#90a4ae";
        } else {
            ctx.fillStyle = "#795548";
        }
    }
}

function dibujarGota(x, y) {
    ctx.fillStyle = "#00bfff";
    ctx.beginPath();
    ctx.moveTo(x, y - 15);
    ctx.quadraticCurveTo(x + 20, y + 5, x, y + 15);
    ctx.quadraticCurveTo(x - 20, y + 5, x, y - 15);
    ctx.fill();
}

function dibujarJugador() {
    ctx.fillStyle = "#0288d1";
    ctx.beginPath();
    ctx.moveTo(jugador.x + 17, jugador.y);

    ctx.quadraticCurveTo(
        jugador.x + 40,
        jugador.y + 25,
        jugador.x + 17,
        jugador.y + 40
    );

    ctx.quadraticCurveTo(
        jugador.x - 5,
        jugador.y + 25,
        jugador.x + 17,
        jugador.y
    );

    ctx.fill();

    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.arc(jugador.x + 10, jugador.y + 18, 4, 0, Math.PI * 2);
    ctx.arc(jugador.x + 24, jugador.y + 18, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "black";
    ctx.beginPath();
    ctx.arc(jugador.x + 10, jugador.y + 18, 2, 0, Math.PI * 2);
    ctx.arc(jugador.x + 24, jugador.y + 18, 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(jugador.x + 17, jugador.y + 24, 5, 0, Math.PI);
    ctx.stroke();
}

function dibujarObjetos() {
    for (var i = 0; i < gotas.length; i++) {
        if (!gotas[i].recogida) {
            dibujarGota(gotas[i].x, gotas[i].y);
        }
    }

    for (var i = 0; i < estrellas.length; i++) {
        if (!estrellas[i].recogida) {
            ctx.fillStyle = "#ffeb3b";
            ctx.font = "25px Arial";
            ctx.fillText("⭐", estrellas[i].x - 12, estrellas[i].y + 10);
        }
    }

    for (var i = 0; i < obstaculos.length; i++) {
        ctx.fillStyle = "#424242";
        ctx.fillRect(
            obstaculos[i].x,
            obstaculos[i].y,
            obstaculos[i].ancho,
            obstaculos[i].alto
        );

        ctx.fillStyle = "#e53935";
        ctx.fillRect(
            obstaculos[i].x + 8,
            obstaculos[i].y + 5,
            obstaculos[i].ancho - 16,
            5
        );
    }
}

function hayColision(a, b) {
    return (
        a.x < b.x + b.ancho &&
        a.x + a.ancho > b.x &&
        a.y < b.y + b.alto &&
        a.y + a.alto > b.y
    );
}

function actualizarJuego() {
    if (!jugando || pausado) {
        return;
    }

    jugador.velocidadX = 0;

    if (teclas["ArrowRight"] || teclas["d"] || teclas["D"]) {
        jugador.velocidadX = 5;
    }

    if (teclas["ArrowLeft"] || teclas["a"] || teclas["A"]) {
        jugador.velocidadX = -5;
    }

    if (
        (teclas["ArrowUp"] || teclas[" "] || teclas["w"] || teclas["W"]) &&
        !jugador.saltando
    ) {
        jugador.velocidadY = -12;
        jugador.saltando = true;
    }

    jugador.x += jugador.velocidadX;
    jugador.y += jugador.velocidadY;

    jugador.velocidadY += 0.5;

    if (jugador.x < 0) {
        jugador.x = 0;
    }

    if (jugador.x + jugador.ancho > canvas.width) {
        jugador.x = canvas.width - jugador.ancho;
    }

    jugador.saltando = true;

    for (var i = 0; i < plataformas.length; i++) {
        var p = plataformas[i];

        if (
            jugador.x + jugador.ancho > p.x &&
            jugador.x < p.x + p.ancho &&
            jugador.y + jugador.alto >= p.y &&
            jugador.y + jugador.alto - jugador.velocidadY <= p.y &&
            jugador.velocidadY >= 0
        ) {
            jugador.y = p.y - jugador.alto;
            jugador.velocidadY = 0;
            jugador.saltando = false;
        }
    }

    if (jugador.y + jugador.alto > canvas.height) {
        jugador.y = canvas.height - jugador.alto;
        jugador.velocidadY = 0;
        jugador.saltando = false;
    }

    for (var i = 0; i < gotas.length; i++) {
        if (!gotas[i].recogida) {
            var distanciaX = jugador.x + 17 - gotas[i].x;
            var distanciaY = jugador.y + 20 - gotas[i].y;

            if (Math.sqrt(distanciaX * distanciaX + distanciaY * distanciaY) < 30) {
                gotas[i].recogida = true;
                puntos += 5;
            }
        }
    }

    for (var i = 0; i < estrellas.length; i++) {
        if (!estrellas[i].recogida) {
            var distanciaX = jugador.x + 17 - estrellas[i].x;
            var distanciaY = jugador.y + 20 - estrellas[i].y;

            if (Math.sqrt(distanciaX * distanciaX + distanciaY * distanciaY) < 30) {
                estrellas[i].recogida = true;
                puntos += 10;
            }
        }
    }

    for (var i = 0; i < obstaculos.length; i++) {
        if (hayColision(jugador, obstaculos[i])) {
            obstaculos.splice(i, 1);
            perderVida();
            break;
        }
    }

    var quedanObjetos = false;

    for (var i = 0; i < gotas.length; i++) {
        if (!gotas[i].recogida) {
            quedanObjetos = true;
        }
    }

    for (var i = 0; i < estrellas.length; i++) {
        if (!estrellas[i].recogida) {
            quedanObjetos = true;
        }
    }

    if (!quedanObjetos && jugando) {
        terminarNivel();
    }

    actualizarDatos();
}

function perderVida() {
    vidas--;

    if (vidas <= 0) {
        perderJuego("¡Te quedaste sin vidas!");
    } else {
        document.getElementById("mensaje").textContent =
            "¡Cuidado! Perdiste una vida.";
    }

    actualizarDatos();
}

function perderJuego(motivo) {
    jugando = false;
    pausado = false;

    clearInterval(intervalo);
    cancelAnimationFrame(animacion);

    ctx.fillStyle = "rgba(0, 0, 0, 0.75)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ff5252";
    ctx.font = "bold 65px Arial";
    ctx.textAlign = "center";
    ctx.fillText("¡PERDISTE!", 450, 190);

    ctx.fillStyle = "white";
    ctx.font = "28px Arial";
    ctx.fillText(motivo, 450, 250);

    ctx.font = "25px Arial";
    ctx.fillText("Puntos obtenidos: " + puntos, 450, 310);

    ctx.font = "20px Arial";
    ctx.fillText("Presiona Iniciar para volver a intentarlo", 450, 370);

    ctx.textAlign = "left";

    document.getElementById("mensaje").textContent =
        "Fin del juego. " + motivo;
}

function ganarJuego() {
    jugando = false;
    pausado = false;

    clearInterval(intervalo);
    cancelAnimationFrame(animacion);

    ctx.fillStyle = "rgba(0, 70, 100, 0.85)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ffeb3b";
    ctx.font = "bold 65px Arial";
    ctx.textAlign = "center";
    ctx.fillText("¡GANASTE!", 450, 190);

    ctx.fillStyle = "white";
    ctx.font = "28px Arial";
    ctx.fillText("¡Salvaste el agua del planeta!", 450, 250);

    ctx.font = "25px Arial";
    ctx.fillText("Puntos obtenidos: " + puntos, 450, 310);

    ctx.font = "22px Arial";
    ctx.fillText("¡Felicidades, completaste los 3 niveles!", 450, 370);

    ctx.textAlign = "left";

    document.getElementById("mensaje").textContent =
        "¡Victoria! Completaste AquaMisión.";
}

function terminarNivel() {
    nivel++;

    if (nivel > niveles.length) {
        ganarJuego();
    } else {
        cargarNivel();
        tiempo = 60;

        document.getElementById("mensaje").textContent =
            "¡Nivel completado! Pasaste al siguiente mapa.";

        actualizarDatos();
    }
}

function dibujarJuego() {
    if (!jugando) {
        return;
    }

    if (!pausado) {
        actualizarJuego();
    }

    dibujarFondo();
    dibujarPlataformas();
    dibujarObjetos();
    dibujarJugador();

    if (pausado) {
        ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "white";
        ctx.font = "bold 55px Arial";
        ctx.textAlign = "center";
        ctx.fillText("PAUSA", 450, 250);
        ctx.textAlign = "left";
    }

    if (jugando) {
        animacion = requestAnimationFrame(dibujarJuego);
    }
}

function iniciarJuego() {
    clearInterval(intervalo);
    cancelAnimationFrame(animacion);

    vidas = 3;
    puntos = 0;
    tiempo = 60;
    nivel = 1;
    pausado = false;
    jugando = true;

    cargarNivel();
    actualizarDatos();

    document.getElementById("mensaje").textContent =
        "¡Comienza la misión! Recoge todas las gotas y estrellas.";

    intervalo = setInterval(function() {
        if (jugando && !pausado) {
            tiempo--;

            if (tiempo <= 0) {
                tiempo = 0;
                actualizarDatos();
                perderJuego("¡Se acabó el tiempo!");
            } else {
                actualizarDatos();
            }
        }
    }, 1000);

    dibujarJuego();
}

function pausarJuego() {
    if (jugando) {
        pausado = !pausado;

        if (pausado) {
            document.getElementById("mensaje").textContent =
                "Juego pausado.";
        } else {
            document.getElementById("mensaje").textContent =
                "¡Continúa la misión!";
            dibujarJuego();
        }
    }
}

function mostrarInstrucciones() {
    alert(
        "INSTRUCCIONES DE AQUAMISIÓN\n\n" +
        "1. Usa las flechas o A y D para moverte.\n" +
        "2. Presiona espacio o flecha arriba para saltar.\n" +
        "3. Recoge todas las gotas de agua.\n" +
        "4. Recoge las estrellas para ganar puntos extra.\n" +
        "5. Evita los obstáculos porque perderás vidas.\n" +
        "6. Tienes 60 segundos por nivel.\n" +
        "7. Completa los 3 mapas para ganar.\n\n" +
        "¡Ayuda a cuidar el agua!"
    );
}

/* Controles de computadora */
document.addEventListener("keydown", function(event) {
    teclas[event.key] = true;

    if (
        event.key == " " ||
        event.key == "ArrowUp" ||
        event.key == "ArrowDown" ||
        event.key == "ArrowLeft" ||
        event.key == "ArrowRight"
    ) {
        event.preventDefault();
    }
});

document.addEventListener("keyup", function(event) {
    teclas[event.key] = false;
});

/* Botones principales */
document.getElementById("iniciar").addEventListener("click", iniciarJuego);
document.getElementById("pausar").addEventListener("click", pausarJuego);
document.getElementById("instrucciones").addEventListener("click", mostrarInstrucciones);

/* Controles táctiles para celular */
function configurarControlTactil(idBoton, tecla) {
    var boton = document.getElementById(idBoton);

    function presionar(event) {
        event.preventDefault();
        teclas[tecla] = true;

        if (boton.setPointerCapture && event.pointerId !== undefined) {
            boton.setPointerCapture(event.pointerId);
        }
    }

    function soltar(event) {
        event.preventDefault();
        teclas[tecla] = false;
    }

    boton.addEventListener("pointerdown", presionar);
    boton.addEventListener("pointerup", soltar);
    boton.addEventListener("pointercancel", soltar);

    boton.addEventListener("lostpointercapture", function() {
        teclas[tecla] = false;
    });
}

configurarControlTactil("izquierda", "ArrowLeft");
configurarControlTactil("derecha", "ArrowRight");
configurarControlTactil("saltar", "ArrowUp");

/* Dibujar pantalla inicial */
dibujarFondo();
dibujarPlataformas();
dibujarJugador();