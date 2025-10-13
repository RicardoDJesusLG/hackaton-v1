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
});