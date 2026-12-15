export function crearProducto(imagen, producto, precio, cantidadActual, onDecrementar, onIncrementar){
    const card = document.createElement("article");
    card.className = "producto-tarjeta";

    let imgProducto = document.crateElement("img");
    imgProducto.src = imagen;

    let nombreProducto = document.createElement("h2");
    nombreProducto.textContent = producto;

    let precioProducto = document.createElement("h3");
    precioProducto.textContent = precio + " €";

    let seccionStock = document.createElement("div");
    
    let stockProducto = document.createElement("p");
    stockProducto.textContent = cantidadActual;

    let btnMas, btnMenos = document.createElement("button");
    btnMas.addEventListener("click",onIncrementar);
    btnMenos.addEventListener("click",onDecrementar);

    card.appendChild(imgProducto);
    card.appendChild(nombreProducto);
    card.appendChild(precioProducto);
    seccionStock.appendChild(stockProducto);
    seccionStock.appendChild(btnMas);
    seccionStock.appendChild(btnMenos);
    card.appendChild(seccionStock);

    return card;
}

