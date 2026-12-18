
export function crearResumen(resumen, eliminar) {
    const panel = document.createElement("div");
    let total = 0;
    let envioGratis = false;

    let titulo = document.createElement("h2");
    titulo.textContent = "Carrito de compra";
    panel.appendChild(titulo);

    panel.className = "resumen";

    for (let producto of resumen) {
        if (producto.enCarrito == true) {
            let articulo = document.createElement("article");

            let nombreProducto = document.createElement("h3");
            nombreProducto.textContent = producto.nombre;

            let precioProducto = document.createElement("h4");
            precioProducto.textContent = producto.precio + " €";

            let unidadesProducto = document.createElement("p");
            unidadesProducto.textContent = "x " + producto.cantidad;

            total += producto.precio * producto.cantidad;

            articulo.appendChild(nombreProducto);
            articulo.appendChild(precioProducto);
            articulo.appendChild(unidadesProducto);

            panel.appendChild(articulo);
        }    
    }

    if (total >= 100) {
        envioGratis = true;
    }

    let precioTotal = document.createElement("h2");
    precioTotal.textContent = "Total: " + total.toFixed(2) + " €";

    let msgEnvio = document.createElement("p");
    msgEnvio.textContent = "¡Envío gratis aplicado!";
    msgEnvio.style.display = "none";

    if (envioGratis) {
        msgEnvio.style.display = "block";
    }

    let btnVaciar = document.createElement("button");
    btnVaciar.addEventListener("click", eliminar);
    btnVaciar.textContent = "Vaciar carrito";

    panel.appendChild(precioTotal);
    panel.appendChild(msgEnvio);
    panel.appendChild(btnVaciar);

    return panel;
}
