export function crearResumen(resumen,eliminar){
    const panel = document.createElement("div");
    let total;
    let envioGratis = false;
    
    let titulo = document.createElement("h2");
    titulo.textContent = "Carrito de compra";
    panel.appendChild(titulo);

    panel.className = "resumen";
    for(let producto of resumen){
        let articulo = document.createElement("article");
        let nombreProducto = document.createElement("h3");
        nombreProducto.textContent = producto.nombre;

        let precioProducto = document.createElement("h4");
        precioProducto.textContent = producto.precio;

        let unidadesProducto = document.createElement("p");
        unidadesProducto.textContent = "x " + producto.unidades;

        total += producto.precio;
        if(total >= 100)
            envioGratis = true;

        articulo.appendChild(nombreProducto);
        articulo.appendChild(precioProducto);
        articulo.appendoChild(unidadesProducto);
        panel.appendChild(articulo);
    }
    let precioTotal = document.createElement("h2");
    precioTotal.textContent = total;

    let msgEnvio = document.createElement("p");
    msgEnvio.textContent = "El precio de tu pedido es mayor a 100€ - Envío gratis aplicado!";
    msgEnvio.style.display = "none";
    if(envioGratis == true)
        msgEnvio.style.display = "block";

    let btnVaciar = document.createElement("button");
    btnVaciar.addEventListener("click",eliminar);
    btnVaciar.textContent = "Vaciar carrito";

    panel.appendChild(precioTotal);
    panel.appendChild(msgEnvio);
    panel.appendChild(btnVaciar);

    return panel;
}