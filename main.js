// ==========================================
// LÓGICA GENERAL - TIENDA GAMESIR
// Archivo: JS/app.js
// ==========================================

// --- 1. CARRITO DE COMPRAS ---
let carrito = JSON.parse(localStorage.getItem('carritoGamesir')) || [];
actualizarContador();

function agregarAlCarrito(nombre, precio) {
    carrito.push({ nombre: nombre, precio: precio });
    localStorage.setItem('carritoGamesir', JSON.stringify(carrito));
    actualizarContador();
    mostrarNotificacion(nombre + ' agregado al carrito');
}

function actualizarContador() {
    const badge = document.getElementById('contador-carrito');
    if (badge) {
        badge.textContent = carrito.length;
    }
}

function mostrarCarrito() {
    const contenedor = document.getElementById('lista-carrito');
    const totalTexto = document.getElementById('total-carrito');
    if (!contenedor || !totalTexto) return;

    contenedor.innerHTML = '';
    let total = 0;

    if (carrito.length === 0) {
        contenedor.innerHTML = '<p class="text-secondary text-center my-3">Tu carrito está vacío.</p>';
        totalTexto.textContent = '0';
        return;
    }

    carrito.forEach((producto, index) => {
        total += producto.precio;
        contenedor.innerHTML += `
            <div class="d-flex justify-content-between align-items-center mb-2 pb-2 border-bottom border-secondary">
                <div>
                    <strong class="d-block">${producto.nombre}</strong>
                    <small class="texto-acento">$${producto.precio} MXN</small>
                </div>
                <button class="btn btn-sm btn-outline-danger" onclick="eliminarProducto(${index})">X</button>
            </div>
        `;
    });

    totalTexto.textContent = total;
}

function eliminarProducto(index) {
    carrito.splice(index, 1);
    localStorage.setItem('carritoGamesir', JSON.stringify(carrito));
    actualizarContador();
    mostrarCarrito();
}

function vaciarCarrito() {
    carrito = [];
    localStorage.removeItem('carritoGamesir');
    actualizarContador();
    mostrarCarrito();
}

function finalizarCompra(rutaGracias) {
    if (carrito.length === 0) {
        alert('Agrega al menos un control antes de finalizar tu compra.');
        return;
    }
    localStorage.removeItem('carritoGamesir');
    window.location.href = rutaGracias;
}

function mostrarNotificacion(texto) {
    const toastElemento = document.getElementById('toastCarrito');
    const mensajeElemento = document.getElementById('mensaje-toast');
    if (toastElemento && mensajeElemento) {
        mensajeElemento.textContent = texto;
        const toast = new bootstrap.Toast(toastElemento);
        toast.show();
    }
}

// --- 2. FOLIO EN GRACIAS.HTML ---
const ordenElemento = document.getElementById('numero-orden');
if (ordenElemento) {
    const folioAleatorio = Math.floor(10000 + Math.random() * 90000);
    ordenElemento.textContent = '#GS-' + folioAleatorio;
}

// --- 3. MODO CLARO / MODO OSCURO ---
// Si el usuario había activado el modo claro antes, lo aplicamos al cargar
if (localStorage.getItem('temaGamesir') === 'claro') {
    document.body.classList.add('modo-claro');
}

function cambiarTema() {
    document.body.classList.toggle('modo-claro');
    // Guardamos la preferencia en localStorage
    if (document.body.classList.contains('modo-claro')) {
        localStorage.setItem('temaGamesir', 'claro');
    } else {
        localStorage.setItem('temaGamesir', 'oscuro');
    }
}

// --- 4. CONTADOR DE VISITAS CON LOCALSTORAGE ---
let visitas = localStorage.getItem('visitasGamesir') || 0;
visitas = Number(visitas) + 1;
localStorage.setItem('visitasGamesir', visitas);

const textoVisitas = document.getElementById('contador-visitas');
if (textoVisitas) {
    textoVisitas.textContent = visitas;
}

// --- 5. BOTÓN FLOTANTE PARA SUBIR ---
function subirArriba() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- 6. VALIDACIÓN DEL FORMULARIO DE CONTACTO ---
function validarFormulario(evento) {
    evento.preventDefault(); // Evita que la página se recargue

    const nombre = document.getElementById('nombreContacto').value.trim();
    const correo = document.getElementById('correoContacto').value.trim();
    const mensaje = document.getElementById('mensajeContacto').value.trim();
    const alerta = document.getElementById('alerta-formulario');

    if (nombre === '' || correo === '' || mensaje === '') {
        alerta.className = 'alert alert-danger mt-3';
        alerta.textContent = 'Por favor, completa todos los campos.';
        return;
    }

    if (!correo.includes('@') || !correo.includes('.')) {
        alerta.className = 'alert alert-danger mt-3';
        alerta.textContent = 'Ingresa un correo electrónico válido.';
        return;
    }

    alerta.className = 'alert alert-success mt-3';
    alerta.textContent = '¡Mensaje enviado correctamente! Te responderemos pronto.';
    document.getElementById('formContacto').reset();
}
