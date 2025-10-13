
    
    //  PLANTILLA DE FUNCIONALIDAD - BOTONES "AGREGAR AL CARRITO" 
    
    
    //  Seleccionamos todos los botones que tengan la clase 'btn compras'
    const botonesCarrito = document.querySelectorAll('.btn.compras');

    //  Recorremos todos los botones y les añadimos un evento 'click'
    botonesCarrito.forEach((boton, index) => {
        boton.addEventListener('click', (event) => {
            event.preventDefault(); // Evita que recargue la página si es un <a href="#">
            
            //  Obtenemos la card completa del producto
            const card = boton.closest('.cards');

            //  Extraemos la información básica del producto (plantilla base)
            const producto = {
                id: index + 1, // Solo temporal, se reemplazará con ID real después
                nombre: card.querySelector('.card-title')?.textContent || "Producto sin nombre",
                descripcion: card.querySelector('.card-text')?.textContent || "Sin descripción",
                imagen: card.querySelector('img')?.src || "",
                precio: "Por definir", // Se agregará luego si hay datos de precios
            };

            //  Por ahora, solo mostramos en consola la información del producto
            console.log("🛒 Producto agregado (estructura base):", producto);

            //  Futuro: Aquí se insertará la lógica del carrito (localStorage, arrays, DOM, etc.)
        });
    });

    console.log("Plantilla de botones cargada y lista para pruebas ");
// 
// ---FUNCIÓN PARA REDIRIGIR al carrito en opciones deportes ---

    function redirigirACarrito(deporte) {
        // Codificamos el nombre del deporte para que sea seguro en una URL (ej: "Surf y Tabla" se convierte en "Surf%20y%20Tabla")
        const deporteCodificado = encodeURIComponent(deporte);
        
        // Construimos la URL final con el parámetro
        const urlDestino = `carrito.html?deporte=${deporteCodificado}`;
        
        // Redirigimos al usuario a la nueva página
        window.location.href = urlDestino;
    }

//carrito redireccionado de opciones deportes

document.addEventListener('DOMContentLoaded', () => {
    // Creamos un objeto para leer los parámetros de la URL actual
    const parametros = new URLSearchParams(window.location.search);
    
    // Obtenemos el valor del parámetro 'deporte'
    const deporteSeleccionado = parametros.get('deporte');

    if (deporteSeleccionado) {
        // ¡Ahora tienes el deporte! Puedes usarlo para cambiar el título o filtrar productos.
        console.log("El usuario eligió:", deporteSeleccionado);
        
        // Ejemplo: Cambiar un título en la página del carrito
        const titulo = document.getElementById('titulo-carrito'); // El script buscará este ID en el HTML
        if (titulo) {
            // Decodificamos el nombre por si tiene caracteres especiales como '%20' para los espacios
            titulo.textContent = `Equipo recomendado para ${decodeURIComponent(deporteSeleccionado)}`;
        }
    }
})


const botonesCarrito = document.querySelectorAll('.btn.compras');

// Recorre cada botón y agrega evento click
botonesCarrito.forEach((boton) => {
    boton.addEventListener('click', (event) => {
        event.preventDefault(); // evita que el enlace recargue la página
        alert("¡Has agregado una MisteryBox al carrito!"); // mensaje provisional
        console.log("⚡ Click detectado en 'Agregar al carrito'");
    });
});





/*

// FUNCIONALIDAD DEL CARRITO  

// Array para almacenar los productos añadidos al carrito
let carrito = [];

// Selecciona el span donde se mostrará el contador
const contadorCarrito = document.getElementById('cart-count');

// Selecciona todos los botones de compra
const botonesCarrito = document.querySelectorAll('.btn.compras');

// Recorre cada botón y agrega evento click
botonesCarrito.forEach((boton, index) => {
    boton.addEventListener('click', (event) => {
        event.preventDefault();

        // Obtiene la card asociada al botón
        const card = boton.closest('.cards');

        // Crea un objeto producto
        const producto = {
            id: index + 1,
            nombre: card.querySelector('.card-title')?.textContent || "Sin nombre",
            descripcion: card.querySelector('.card-text')?.textContent || "Sin descripción",
            imagen: card.querySelector('img')?.src || "",
            precio: "Por definir" // puedes agregar luego un precio
        };

        // Agrega el producto al array del carrito
        carrito.push(producto);

        // Actualiza el contador en el DOM
        contadorCarrito.textContent = carrito.length;

        // Debug: muestra en consola el carrito completo
        console.log("Carrito actualizado:", carrito);
    });
});
*/