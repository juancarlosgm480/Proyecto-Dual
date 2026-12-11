export function crearResumen(resumen,eliminar){
    const panel = document.createElement("div");
    let total;
    let envioGratis = false;
    
    panel.className = "resumen";
    for(let producto of resumen){
        let articulo = document.createElement("article");
        let nombreProducto = document.createElement("h2");
        nombreProducto.textContent = producto.nombre;

        let precioProducto = document.createElement("h3");
        precioProducto.textContent = producto.precio;

        let unidadesProducto = document.createElement("h3");
        unidadesProducto.textContent = "x " + producto.unidades;

        let btnQuitar = document.createElement("button");
        btnQuitar.textContent = "X";
        btnQuitar.addEventListener("click",eliminar);

        total += producto.precio;
        if(total >= 100)
            envioGratis = true;

        articulo.appendChild(btnQuitar);
        panel.appendChild(articulo);
    }
    let precioTotal = document.createElement("h2");
    precioTotal.textContent = total;

    let msgEnvio = document.createElement("p");
    msgEnvio.style.display = "none";
    if(envioGratis == true)
        msgEnvio.style.display = "block";

    panel.appendChild(precioTotal);
    panel.appendChild(msgEnvio);

    return panel;
}