
export function crearProductCard(producto, cantidadActual, onCambiarCantidad) {
    let div = document.createElement("article");
    div.className = "producto";

    let imagen = document.createElement("img");
    imagen.src = producto.image;
    imagen.alt = producto.nombre;

    let nombre = document.createElement("h3");
    nombre.textContent = producto.nombre;

    let precio = document.createElement("p");
    precio.textContent = producto.precio + " €";

    let stock = document.createElement("p");
    stock.textContent = "Stock disponible: " + (producto.stock - cantidadActual);

    let cantidad = document.createElement("div");
    cantidad.className = "cantidad";

    let menos = document.createElement("button");
    menos.textContent = "-";
    menos.disabled = cantidadActual === 0;

    menos.addEventListener("click", function() {
        onCambiarCantidad(producto.id, cantidadActual - 1);
    });

    let unidades = document.createElement("span");
    unidades.textContent = cantidadActual;

    let mas = document.createElement("button");
    mas.textContent = "+";
    mas.disabled = cantidadActual === producto.stock;

    mas.addEventListener("click", function() {
        onCambiarCantidad(producto.id, cantidadActual + 1);
    });

    cantidad.appendChild(menos);
    cantidad.appendChild(unidades);
    cantidad.appendChild(mas);

    div.appendChild(imagen);
    div.appendChild(nombre);
    div.appendChild(precio);
    div.appendChild(stock);
    div.appendChild(cantidad);

    let restantes = producto.stock - cantidadActual;

    if (restantes > 0 && restantes <= 2) {
        let aviso = document.createElement("p");
        aviso.textContent = "¡Últimas unidades!";
        div.appendChild(aviso);
    }

    return div;
}
