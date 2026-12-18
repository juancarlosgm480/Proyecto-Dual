
import { crearProducto } from "./components/ProductCard.js";
import { crearResumen } from "./components/OrderSummary.js";

let tablero = document.getElementById("productos");
let sumario = document.getElementById("sumario");

const productos = [
    { id: 1, nombre: "Teclado Mecánico RGB", enCarrito: false, precio: 65, cantidad: 0, stock: 4, stockInicial: 4, image: "https://www.toysrus.es/medias/?context=bWFzdGVyfHByb2R1Y3RfaW1hZ2VzfDg2MjgxfGltYWdlL2pwZWd8YURnMEwyZ3hZeTh4TWpNMk5EQXlNVE01T1RVNE1nfDg3ZDVmNWI0YTI5NDQ4ZGYxYjk3M2MyZmEzYjM1ZmU0ZmEzMTg1NGVmMTgwNjVkYTE3MzI4NGRiMmIyOTQ2NzI" },
    { id: 2, nombre: "Ratón Inalámbrico Pro", enCarrito: false, precio: 45, cantidad: 0,  stock: 2, stockInicial: 2, image: "https://m.media-amazon.com/images/I/41+czYIDqTL._AC_UF1000,1000_QL80_.jpg" },
    { id: 3, nombre: "Alfombrilla XL", enCarrito: false, precio: 18, cantidad: 0,  stock: 10, stockInicial: 10, image: "https://thumb.pccomponentes.com/w-530-530/articles/1061/10612691/5480-cool-alfombrilla-gaming-xl-rgb-caracteristicas.jpg" },
    { id: 5, nombre: "Traje Grinch", enCarrito: false, precio: 55.65, cantidad: 0,  stock: 21, stockInicial: 21, image: "https://correos-market.ams3.cdn.digitaloceanspaces.com/prod/uploads/correos-marketplace-shop/1/product/258307-hcgw6j4o-kebedo-moda-disfraz-el-grinch-criatura-verde-navidena-mascara-latex-traje-santa-terciopelo-rojo-6.jpg" },
    { id: 7, nombre: "PS5", enCarrito: false, precio: 599, cantidad: 0,  stock: 8, stockInicial: 8, image: "https://media.ldlc.com/r1600/ld/products/00/06/08/64/LD0006086464.jpg" },
    { id: 8, nombre: "Árbol de navidad", enCarrito: false, precio: 50, cantidad: 0, stock: 3, stockInicial: 3, image: "https://media.istockphoto.com/id/184862333/es/foto/%C3%A1rbol-de-navidad-con-luces-y-regalos-aislado-en-blanco.jpg?s=612x612&w=0&k=20&c=xEP1R8jXyJ6Ru-yAxG3iXCzW7IhobU32biTPeTO3eGQ=" }
];

console.log(productos.length);

function mostrarProductos() {

    tablero.innerHTML = "";

    productos.forEach(e => {
        let imagen = e.image;
        let producto = e.nombre;
        let precio = e.precio;
        let stock = e.stock; 

        function onIncrementar() {
            console.log("Incrementar funciona");
            if (e.cantidad < e.stockInicial) {
                e.cantidad++;
                e.stock--;
                mostrarProductos();
                actualizarResumen();
            }
        }

        

        function onDecrementar() {
            if (e.cantidad > 0) {
                e.stock++;
                e.cantidad--;
                mostrarProductos();
                actualizarResumen();
            }
        }

        if (e.cantidad != 0) {
            e.enCarrito = true;
        }else {
            e.enCarrito = false;
        }
        
        let productoElement =crearProducto(imagen, producto, precio, stock, onDecrementar, onIncrementar, e.cantidad);
        let tablero = document.getElementById("productos");
        
        tablero.appendChild(productoElement);
    });
}



mostrarProductos();
crearResumen(productos, vaciarCarrito);

function actualizarResumen() {
    sumario.innerHTML = "";

    let resumenElement = crearResumen(productos, vaciarCarrito);

    sumario.appendChild(resumenElement);
}

function vaciarCarrito() {
    productos.forEach(e => {
        e.cantidad = 0;
        e.stock = e.stockInicial;
    });

    mostrarProductos();
    actualizarResumen();
}