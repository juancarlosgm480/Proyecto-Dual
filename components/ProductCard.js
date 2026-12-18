export function crearProducto(imagen, producto, precio, stock, onDecrementar, onIncrementar, cantidad) {
    const card = document.createElement("article");
    card.className = "producto-tarjeta";

    let imgProducto = document.createElement("img");
    imgProducto.src = imagen;

    let nombreProducto = document.createElement("h2");
    nombreProducto.textContent = producto;

    let precioProducto = document.createElement("h3");
    precioProducto.textContent = precio + " €";

    let seccionStock = document.createElement("div");

    let stockProducto = document.createElement("p");
    stockProducto.textContent = "Unidades disponibles: " + stock;

    let btnMas = document.createElement("button");
    let btnMenos = document.createElement("button");
    btnMas.addEventListener("click", onIncrementar);
    btnMenos.addEventListener("click", onDecrementar);

    seccionStock.className = "cantidad";

    btnMas.textContent = "+";
    btnMenos.textContent = "-";

    let cantidadSeleccionada = document.createElement("p");
    cantidadSeleccionada.textContent = cantidad;

    card.appendChild(imgProducto);
    card.appendChild(nombreProducto);
    card.appendChild(precioProducto);
    seccionStock.appendChild(stockProducto);
    seccionStock.appendChild(btnMas);
    seccionStock.appendChild(cantidadSeleccionada);
    seccionStock.appendChild(btnMenos);
    card.appendChild(seccionStock);

    return card;
}

