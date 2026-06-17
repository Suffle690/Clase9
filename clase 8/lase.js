const numeros = [1,2,3,4,5];
const nombres = ["juan", "pedro", "maria", "carlos", "luis"];
const materias = ["Matematicas", "Ingles", "Historia", "Geografia", "Biologia"];

const pares = numeros.filter(n => n%2 === 0);
const nombresimpares = nombres.filter(n => n.length%2 != 0);
console.log(pares);
console.log(nombresimpares);


const cantidadcaracteres = nombres.map(n => n.length);
const dobles = numeros.map(n => n*2);
console.log(dobles);
console.log(cantidadcaracteres);



const encontrado = nombres.find(n => n === "juan");
const encontrar2 = materias.find(m => m.toLowerCase() === "geometria"); 
const encontrar3 = materias.findIndex(m => m.toLowerCase() === "geografia");
// let resultado = encontrar3;
// console.log(resultado);






const vehiculo ={
    marca: "kia",
    anio: 2020,
    modelo: "sorento",
}
console.log(vehiculo);


let casa={
    lugar: "guadalajara",            
    precio: 10000,
    piso: 5,
    habitaciones: 4,
}
let estudiante={
    nombre: "juan",
    edad: 20,
    curso: "ingles",
}
console.log(estudiante.edad);



function person(nombre, edad, cedula){
    this.nombre = nombre;
    this.edad = edad;
    this.cedula = cedula;
}
let estudiante2 = new person("carlos", 20, "123456789");
console.log(estudiante2);


function compu (procesadormarca, monitormarca, tecladomarca, mousemarca){
    this.procesador = procesadormarca;
    this.monitor = monitormarca;
    this.teclado = tecladomarca;
    this.mouse = mousemarca;
}
let computador = new compu("Intel i7", "thinkcenter", "Lenovo", "Lenovo");
console.log(computador);


function Parques (nombre, direccion, precioentrada){
    this.nombre = nombre;
    this.direccion = direccion;
    this.precio = precioentrada;
}
let parque = new Parques("parque de la vida", "calle de la vida", "$10");


function jugador (nomnbre){
    this.nombre = nomnbre;
    this.puntuacion = 100;
    this.estado = "en juego";
    this.danio = function(cantidad) {
    this.puntuacion -= cantidad;
    return`${this.nombre} recibio ${cantidad} puntos`;
    }
    
}
let jugadorUno = new jugador("juan");
let jugadorDos = new jugador("pedro");
console.log(jugadorDos.danio(-70));

