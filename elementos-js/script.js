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

var contenedor = document.getElementById('elementos');
var inputColor = document.getElementById('color');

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
    var elemento = document.createElement('div');
    elemento.className = 'elemento';
    elemento.style.backgroundColor = colorActual;

    var imagen = document.createElement('img');
    imagen.src = fruta.imagen;
    imagen.alt = fruta.nombre;

    var pie = document.createElement('div');
    pie.className = 'pie';

    var nombre = document.createElement('p');
    nombre.className = 'nombre';
    nombre.textContent = fruta.nombre;

    var botonCambiar = document.createElement('button');
    botonCambiar.type = 'button';
    botonCambiar.className = 'cambiar';
    botonCambiar.textContent = 'Cambiar';

    var botonBorrar = document.createElement('button');
    botonBorrar.type = 'button';
    botonBorrar.className = 'borrar';
    botonBorrar.textContent = 'Borrar';

    pie.appendChild(nombre);
    pie.appendChild(botonCambiar);
    pie.appendChild(botonBorrar);
    elemento.appendChild(imagen);
    elemento.appendChild(pie);
    contenedor.appendChild(elemento);
}

function aplicarColor(color) {
    colorActual = color;

    // Fondo de todos los elementos
    var elementos = document.querySelectorAll('.elemento');
    for (var i = 0; i < elementos.length; i++) {
        elementos[i].style.backgroundColor = color;
    }

    // Extra: tonalidades del color para toda la página
    var raiz = document.documentElement.style;
    raiz.setProperty('--principal', color);
    raiz.setProperty('--oscuro', tono(color, 0, 0.6));
    raiz.setProperty('--claro', tono(color, 255, 0.6));
    raiz.setProperty('--muy-claro', tono(color, 255, 0.88));
}

function resetear() {
    inputColor.value = COLOR_INICIAL;
    aplicarColor(COLOR_INICIAL);
    contenedor.innerHTML = '';
    for (var i = 0; i < 5; i++) {
        crearElemento(frutas[i]);
    }
}

document.getElementById('cambiarColor').addEventListener('click', function () {
    aplicarColor(inputColor.value);
});

document.getElementById('anadir').addEventListener('click', function () {
    crearElemento(frutaAlAzar());
});

document.getElementById('resetear').addEventListener('click', resetear);

// Los elementos se crean después, por eso se escucha el clic en el contenedor
contenedor.addEventListener('click', function (evento) {
    var boton = evento.target;
    var elemento = boton.closest('.elemento');

    if (boton.classList.contains('cambiar')) {
        var imagen = elemento.querySelector('img');
        var nueva = frutaAlAzar(imagen.alt);
        imagen.src = nueva.imagen;
        imagen.alt = nueva.nombre;
        elemento.querySelector('.nombre').textContent = nueva.nombre;
    }

    if (boton.classList.contains('borrar')) {
        elemento.remove();
    }
});

resetear();
