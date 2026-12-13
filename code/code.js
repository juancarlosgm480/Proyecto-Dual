
import { crearProductCard } from "./components/ProductCard.js";
import { crearOrderSummary } from "./components/OrderSumary.js";

let tablero = document.getElementById("productos");
let sumario = document.getElementById("sumario");

const productos = [
    { id: 1, nombre: "Teclado Mecánico RGB", precio: 65, stock: 4, image: "https://www.toysrus.es/medias/?context=bWFzdGVyfHByb2R1Y3RfaW1hZ2VzfDg2MjgxfGltYWdlL2pwZWd8YURnMEwyZ3hZeTh4TWpNMk5EQXlNVE01T1RVNE1nfDg3ZDVmNWI0YTI5NDQ4ZGYxYjk3M2MyZmEzYjM1ZmU0ZmEzMTg1NGVmMTgwNjVkYTE3MzI4NGRiMmIyOTQ2NzI" },
    { id: 2, nombre: "Ratón Inalámbrico Pro", precio: 45, stock: 2, image: "https://m.media-amazon.com/images/I/41+czYIDqTL._AC_UF1000,1000_QL80_.jpg" },
    { id: 3, nombre: "Alfombrilla XL", precio: 18, stock: 10, image: "https://thumb.pccomponentes.com/w-530-530/articles/1061/10612691/5480-cool-alfombrilla-gaming-xl-rgb-caracteristicas.jpg" },
    { id: 4, nombre: "Tanga de Cedric", precio: 2200, stock: 2, image: "https://m.media-amazon.com/images/I/414emdGrONL._AC_UY1000_.jpg" },
    { id: 5, nombre: "Traje Grinch", precio: 55.65, stock: 21, image: "https://correos-market.ams3.cdn.digitaloceanspaces.com/prod/uploads/correos-marketplace-shop/1/product/258307-hcgw6j4o-kebedo-moda-disfraz-el-grinch-criatura-verde-navidena-mascara-latex-traje-santa-terciopelo-rojo-6.jpg" },
    { id: 6, nombre: "Niño Filipino", precio: 3, stock: 1, image: "https://thumbs.dreamstime.com/b/muchacho-filipino-lindo-en-el-fondo-blanco-con-la-mochila-61411444.jpg" },
    { id: 7, nombre: "PS5", precio: 599, stock: 8, image: "https://media.ldlc.com/r1600/ld/products/00/06/08/64/LD0006086464.jpg" },
    { id: 8, nombre: "Árbol de navidad", precio: 50, stock: 3, image: "https://media.istockphoto.com/id/184862333/es/foto/%C3%A1rbol-de-navidad-con-luces-y-regalos-aislado-en-blanco.jpg?s=612x612&w=0&k=20&c=xEP1R8jXyJ6Ru-yAxG3iXCzW7IhobU32biTPeTO3eGQ=" }
];

let seleccion = {};

productos.forEach(producto => {
    seleccion[producto.id] = 0;
});

function cambiarCantidad(id, cantidad) {
    seleccion[id] = cantidad;
    actualizarInterfaz();
}

function vaciarCarrito() {
    productos.forEach(producto => {
        seleccion[producto.id] = 0;
    });
    actualizarInterfaz();
}

function actualizarInterfaz() {
    tablero.innerHTML = "";
    sumario.innerHTML = "";

    let totalUnidades = 0;
    let importeTotal = 0;

    productos.forEach(producto => {
        let tarjeta = crearProductCard(
            producto,
            seleccion[producto.id],
            cambiarCantidad
        );
        tablero.appendChild(tarjeta);
        totalUnidades += seleccion[producto.id];
        importeTotal += producto.precio * seleccion[producto.id];
    });

    let resumen = {
        totalUnidades: totalUnidades,
        importeTotal: importeTotal,
        envioGratis: importeTotal > 100,

        productos: productos.map(producto => ({
            ...producto,
            unidades: seleccion[producto.id]
        }))
    };
    
    let panel = crearOrderSummary(resumen, vaciarCarrito);
    sumario.appendChild(panel);
}

actualizarInterfaz();
