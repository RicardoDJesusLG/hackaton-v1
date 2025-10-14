// ====================================================================
// 1. Array de Productos (Simulación de Base de Datos)
// ====================================================================

const PRODUCTOS_DISPONIBLES = [
    { 
        id: "arena-kit-mujer", 
        nombre: "Kit Natación Arena Mujer", 
        precio: 950.00, 
        descripcion: "Kit: Traje de baño completo negro para mujer con gorra de silicona y goggles de puente fijo",
        imagen: "./img/New T.jpg",
        deporte: "Natación"
    },
    { 
        id: "scott-burke-tabla", 
        nombre: "Tabla Scott Burke X10", 
        precio: 4200.00, 
        descripcion: "Tabla de surf X10 adulto",
        imagen: "./img/Tabla 1.jpg",
        deporte: "Surf y Tabla"
    },
    { 
        id: "arena-bermudas-hombre", 
        nombre: "Bermudas Arena Hombre", 
        precio: 450.00, 
        descripcion: "Bermudas de natación cortas rojo para hombre",
        imagen: "./img/Traje H.jpg",
        deporte: "Natación"
    },
    { 
        id: "nabaiji-gorra", 
        nombre: "Gorra Natación Nabaiji", 
        precio: 250.00, 
        descripcion: "Gorra natación azul revestida silicón talla M",
        imagen: "./img/Gorra H.jpg",
        deporte: "Natación"
    },
    { 
        id: "speedo-goggles", 
        nombre: "Lentes Speedo Espejo", 
        precio: 780.00, 
        descripcion: "Lentes de natación con cristales de espejo unitalla",
        imagen: "./img/Goggles.jfif",
        deporte: "Natación"
    },
    { 
        id: "fullsand-traje-mujer", 
        nombre: "Traje Fullsand Mujer", 
        precio: 620.00, 
        descripcion: "Traje de baño de natación rojo para mujer",
        imagen: "./img/Traje M.jpg",
        deporte: "Natación"
    },
];

// ====================================================================
// 2. Funcionalidad Global del Carrito
// ====================================================================

// Inicializa el carrito con lo que esté en localStorage o un array vacío
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

/**
 * Añade un producto al carrito o incrementa su cantidad.
 * (Esta es la función llamada desde index.html)
 * @param {string} productoId - El ID único del producto a añadir.
 */
function agregarAlCarrito(productoId) {
    const productoExistente = carrito.find(item => item.id === productoId);
    let productoAgregado = null;

    if (productoExistente) {
        productoExistente.cantidad += 1;
        productoAgregado = productoExistente;
    } else {
        const productoInfo = PRODUCTOS_DISPONIBLES.find(p => p.id === productoId);
        if (productoInfo) {
            productoAgregado = {
                id: productoInfo.id,
                nombre: productoInfo.nombre,
                precio: productoInfo.precio,
                cantidad: 1
            };
            carrito.push(productoAgregado);
        } else {
            console.error(`Error: Producto con ID ${productoId} no encontrado.`);
            return;
        }
    }

    localStorage.setItem('carrito', JSON.stringify(carrito));
    alert(`"${productoAgregado.nombre}" (Cantidad: ${productoAgregado.cantidad}) ha sido añadido al carrito.`);

    // Opcional: Si el usuario está en el carrito.html y añade un producto, actualiza la vista.
    if (document.getElementById('titulo-carrito')) {
        renderizarCarrito();
    }
}

// ====================================================================
// 3. Renderizado del Carrito en carrito.html (VERSIÓN FINAL CORREGIDA)
// ====================================================================

function renderizarCarrito() {
    // CLAVE: Obtener los elementos del DOM DENTRO de la función.
    const contenedorCarrito = document.getElementById('contenedor-productos-carrito');
    const totalMontoElemento = document.getElementById('total-monto-carrito');
    const tituloElemento = document.getElementById('titulo-carrito');

    // Salir si no estamos en carrito.html o si faltan elementos
    if (!contenedorCarrito || !totalMontoElemento || !tituloElemento) return;
    
    // Limpiar el contenido previo
    contenedorCarrito.innerHTML = ''; 

    // 1. Calcular totales
    const totalArticulos = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    const totalMonto = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
    
    // 2. Actualizar encabezado (Soluciona el problema de que el total no se actualiza)
    tituloElemento.textContent = `Tu Carrito (${totalArticulos} artículos)`;
    totalMontoElemento.textContent = `Total en carrito: $${totalMonto.toFixed(2)}`;

    if (carrito.length === 0) {
        contenedorCarrito.innerHTML = '<p class="text-center lead my-5">Tu carrito está vacío. ¡Añade productos!</p>';
        return;
    }

    // 3. Crear la lista de productos
    let htmlProductos = '<ul class="list-group">';

    carrito.forEach(item => {
        const productoInfo = PRODUCTOS_DISPONIBLES.find(p => p.id === item.id);
        const imagenSrc = productoInfo ? productoInfo.imagen : '';
        const subtotal = (item.precio * item.cantidad).toFixed(2);
        
        // Renderizar un elemento de lista para cada producto
        htmlProductos += `
            <li class="list-group-item d-flex justify-content-between align-items-center py-3">
                
                <div class="d-flex align-items-center">
                    
                    <img 
                        src="${imagenSrc}" 
                        class="img-fluid rounded me-3" 
                        style="width: 70px; height: 70px; object-fit: cover;" 
                        alt="${item.nombre}"
                    >

                    <div>
                        <h6 class="mb-0 text-primary">${item.nombre}</h6>
                        <small class="text-muted">Precio unitario: $${item.precio.toFixed(2)}</small>
                    </div>
                </div>
                
                <div class="d-flex align-items-center text-end">
                    
                    <div class="btn-group btn-group-sm me-3" role="group">
                        <button 
                            type="button" 
                            class="btn btn-outline-danger" 
                            onclick="ajustarCantidad('${item.id}', -1)"
                        >
                            -
                        </button>
                        <button type="button" class="btn btn-light border">
                            ${item.cantidad}
                        </button>
                        <button 
                            type="button" 
                            class="btn btn-outline-success" 
                            onclick="ajustarCantidad('${item.id}', 1)"
                        >
                            +
                        </button>
                    </div>

                    <strong class="h5 mb-0 me-3">$${subtotal}</strong>

                    <button 
                        type="button" 
                        class="btn btn-outline-secondary btn-sm" 
                        onclick="eliminarProducto('${item.id}')"
                    >
                        🗑️
                    </button>
                </div>
            </li>
        `;
    });

    htmlProductos += '</ul>';
    contenedorCarrito.innerHTML = htmlProductos;
}
// ====================================================================
// 4. Inicialización al cargar la página
// ====================================================================

/**
 * Función que redirige al carrito con el parámetro de deporte.
 * (Usada en index.html)
 */
function redirigirACarrito(deporte) {
    const deporteCodificado = encodeURIComponent(deporte);
    window.location.href = `carrito.html?deporte=${deporteCodificado}`;
}


document.addEventListener('DOMContentLoaded', () => {
    
    // Si estamos en carrito.html, iniciamos el renderizado del carrito
    if (document.getElementById('titulo-carrito')) {
        const urlParams = new URLSearchParams(window.location.search);
        const deporteSeleccionado = urlParams.get('deporte');

        if (deporteSeleccionado) {
            // Si hay parámetro de deporte (desde la sección de íconos)
            document.getElementById('titulo-carrito').textContent = `Equipo Sugerido para ${decodeURIComponent(deporteSeleccionado)}`;
            // (La lógica para filtrar productos por deporte iría aquí, si la implementaras)
            
        } else {
            // Si se navega al carrito normalmente, renderizar los productos
            renderizarCarrito();
        }
    }

    // Si estás en index.html, la función agregarAlCarrito ya está disponible.
    // El resto de la lógica de index.html (como la redirección) también está lista.
});

// ====================================================================
// 5. Funciones de Ajuste y Eliminación (Corregidas)
// ====================================================================

/**
 * Ajusta la cantidad de un producto en el carrito (incrementa o decrementa).
 * @param {string} productoId - El ID del producto a ajustar.
 * @param {number} cambio - La cantidad a sumar (1 o -1).
 */
function ajustarCantidad(productoId, cambio) {
    const itemIndex = carrito.findIndex(item => item.id === productoId);

    if (itemIndex !== -1) {
        // 1. Aplicar el cambio
        carrito[itemIndex].cantidad += cambio;

        // 2. Si la cantidad llega a 0 o menos, eliminar el producto.
        if (carrito[itemIndex].cantidad <= 0) {
            // Llama a la función de eliminación, que a su vez renderizará la vista.
            eliminarProducto(productoId); 
        } else {
            // 3. Si la cantidad es válida, guardar y actualizar la vista
            localStorage.setItem('carrito', JSON.stringify(carrito));
            
            // ¡CLAVE! Asegurar que la vista se renderiza y actualiza los totales.
            renderizarCarrito(); 
        }
    }
}


/**
 * Elimina completamente un producto del carrito.
 * @param {string} productoId - El ID del producto a eliminar.
 */
function eliminarProducto(productoId) {
    // 1. Filtrar el carrito para remover el producto con el ID dado
    carrito = carrito.filter(item => item.id !== productoId);

    // 2. Guardar y actualizar la vista
    localStorage.setItem('carrito', JSON.stringify(carrito));
    
    // ¡CLAVE! Asegurar que la vista se renderiza después de eliminar.
    renderizarCarrito(); 
}

// ... (El resto del código: renderizarCarrito() y DOMContentLoaded) ...