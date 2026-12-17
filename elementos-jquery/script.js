var frutas = [
    { nombre: 'Manzana', imagen: '../img/manzana.svg' },
    { nombre: 'Plátano', imagen: '../img/platano.svg' },
    { nombre: 'Naranja', imagen: '../img/naranja.svg' },
    { nombre: 'Fresa', imagen: '../img/fresa.svg' },
    { nombre: 'Uvas', imagen: '../img/uvas.svg' },
    { nombre: 'Sandía', imagen: '../img/sandia.svg' },
    { nombre: 'Pera', imagen: '../img/pera.svg' },
    { nombre: 'Cerezas', imagen: '../img/cerezas.svg' }
];

var COLOR_INICIAL = '#ffb74d';
var colorActual = COLOR_INICIAL;

// Mezcla el color con blanco (destino 255) o con negro (destino 0)
function tono(hex, destino, cantidad) {
    var r = parseInt(hex.substring(1, 3), 16);
    var g = parseInt(hex.substring(3, 5), 16);
    var b = parseInt(hex.substring(5, 7), 16);

    r = Math.round(r + (destino - r) * cantidad);
    g = Math.round(g + (destino - g) * cantidad);
    b = Math.round(b + (destino - b) * cantidad);

    return 'rgb(' + r + ', ' + g + ', ' + b + ')';
}

// Devuelve una fruta al azar distinta de la que se indica
function frutaAlAzar(excepto) {
    var fruta;
    do {
        fruta = frutas[Math.floor(Math.random() * frutas.length)];
    } while (fruta.nombre === excepto);
    return fruta;
}

function crearElemento(fruta) {
    var $elemento = $('<div class="elemento"></div>');
    $elemento.css('background-color', colorActual);
    $elemento.append('<img src="' + fruta.imagen + '" alt="' + fruta.nombre + '">');

    var $pie = $('<div class="pie"></div>');
    $pie.append('<p class="nombre">' + fruta.nombre + '</p>');
    $pie.append('<button type="button" class="cambiar">Cambiar</button>');
    $pie.append('<button type="button" class="borrar">Borrar</button>');
    $elemento.append($pie);

    $('#elementos').append($elemento);
    return $elemento;
}

function aplicarColor(color) {
    colorActual = color;

    // Fondo de todos los elementos
    $('.elemento').css('background-color', color);

    // Extra: tonalidades del color para toda la página
    $('html').css({
        '--principal': color,
        '--oscuro': tono(color, 0, 0.6),
        '--claro': tono(color, 255, 0.6),
        '--muy-claro': tono(color, 255, 0.88)
    });
}

function resetear() {
    $('#color').val(COLOR_INICIAL);
    aplicarColor(COLOR_INICIAL);
    $('#elementos').empty();
    for (var i = 0; i < 5; i++) {
        crearElemento(frutas[i]);
    }
}

$(document).ready(function () {
    resetear();

    $('#cambiarColor').click(function () {
        aplicarColor($('#color').val());
    });

    $('#anadir').click(function () {
        crearElemento(frutaAlAzar()).hide().fadeIn(400);
    });

    $('#resetear').click(function () {
        resetear();
    });

    // Los elementos se crean después, por eso se usa delegación con on()
    $('#elementos').on('click', '.cambiar', function () {
        var $elemento = $(this).closest('.elemento');
        var $imagen = $elemento.find('img');
        var nueva = frutaAlAzar($imagen.attr('alt'));

        $imagen.attr({ src: nueva.imagen, alt: nueva.nombre });
        $elemento.find('.nombre').text(nueva.nombre);
    });

    $('#elementos').on('click', '.borrar', function () {
        $(this).closest('.elemento').fadeOut(300, function () {
            $(this).remove();
        });
    });
});
