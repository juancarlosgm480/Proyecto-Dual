
export function crearOrderSummary(resumen, onVaciarCarrito) {
    let panel = document.createElement("section");
    panel.className = "sumario";

    let titulo = document.createElement("h2");
    titulo.textContent = "Resumen del pedido";

    panel.appendChild(titulo);

    resumen.productos.forEach(producto => {
        if (producto.unidades > 0) {
            let articulo = document.createElement("div");
            articulo.className = "producto-sumario";

            let imagen = document.createElement("img");
            imagen.src = producto.image;
            imagen.alt = producto.nombre;

            let informacion = document.createElement("div");

            let nombre = document.createElement("h3");
            nombre.textContent = producto.nombre;

            let cantidad = document.createElement("p");
            cantidad.textContent = "Cantidad: " + producto.unidades;

            let precio = document.createElement("p");
            precio.textContent = "Precio: " + (producto.precio * producto.unidades).toFixed(2) + " €";

            informacion.appendChild(nombre);
            informacion.appendChild(cantidad);
            informacion.appendChild(precio);

            articulo.appendChild(imagen);
            articulo.appendChild(informacion);

            panel.appendChild(articulo);
        }
    });

    let unidades = document.createElement("p");
    unidades.textContent = "Artículos seleccionados: " + resumen.totalUnidades;

    let total = document.createElement("h3");
    total.textContent = "Total: " + resumen.importeTotal.toFixed(2) + " €";

    let envio = document.createElement("p");

    if (resumen.envioGratis) {
        envio.textContent = "Envío gratuito aplicado";
    } else {
        envio.textContent = "Te faltan " + (100 - resumen.importeTotal).toFixed(2) + " € para el envío gratis";
    }

    // Vaciar carrito
    let vaciar = document.createElement("button");
    vaciar.textContent = "Vaciar carrito";
    vaciar.addEventListener("click", onVaciarCarrito);

    panel.appendChild(unidades);
    panel.appendChild(total);
    panel.appendChild(envio);
    panel.appendChild(vaciar);

    return panel;
}
