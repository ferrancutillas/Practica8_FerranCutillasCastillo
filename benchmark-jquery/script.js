// Estados: inicio, esperando, rojo, resultado (o fallo si se pulsa antes)
var estado = 'inicio';
var temporizador;
var momentoRojo;

function mostrar(nuevoEstado, icono, titulo, texto) {
    estado = nuevoEstado;
    $('#zona').removeClass('inicio esperando rojo resultado fallo').addClass(nuevoEstado);
    $('#icono').html(icono);
    $('#titulo').text(titulo);
    $('#texto').text(texto);
}

function empezarEspera() {
    mostrar('esperando', '&#8230;', 'Espera al rojo...', 'Pulsa en cuanto la pantalla se ponga roja');

    // Tiempo al azar entre 1,5 y 5 segundos
    var espera = Math.floor(Math.random() * 3500) + 1500;

    temporizador = setTimeout(function () {
        mostrar('rojo', '!', '¡Pulsa ya!', '');
        momentoRojo = Date.now();
    }, espera);
}

$(document).ready(function () {
    $('#zona').on('mousedown', function () {
        if (estado === 'esperando') {
            clearTimeout(temporizador);
            mostrar('fallo', '&#10006;', '¡Demasiado pronto!', 'Haz clic para volver a intentarlo');
        } else if (estado === 'rojo') {
            var tiempo = Date.now() - momentoRojo;
            mostrar('resultado', '&#9201;', tiempo + ' ms', 'Haz clic para volver a intentarlo');
        } else {
            empezarEspera();
        }
    });
});
