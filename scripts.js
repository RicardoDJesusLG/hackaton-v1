
    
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