const numeroTresArreglo = [1,2,3,4,5,6,7,8,9,10];
const numeroTres = numeroTresArreglo.filter(n => n%3 === 0).map(n => n*2);


const palabraComprobar = (a,b) => {
    let bandera = false;
    for(let i = 0; i < a.length; i++){
        console.log(a[i], b[i]);
        if(a[i] === b[i]){
            bandera = true;

            }
        }                           
        return bandera;
}






//let resultado = palabraComprobar("Bryan", "d");
//console.log(resultado);







let camisa = {
    marca: "Nike",
    color: "Blanco",
    talla: "M"
}
for(let propiedad in camisa){
    console.log(`${propiedad}: ${camisa[propiedad]}`);
}


function carro {
    marca = "kia",
    anio = 2020,
    modelo = "sorento",
    placa = "123456789"

    }
const contadorAtributos = (objeto) => {
    let contador = 0;
    for(let llave in objeto){
     
       contador++;
    }
    return contador;
}

const palabras = ["escarabajo, higo, pecadores"];
    let acumulador = 0
    for(let i = 0; i< palabras.length; i++)
        acumulador += palabras[i].length;
         
    return contador;






    
function palabras = (palabrauno,palabrados)
if (palabrauno.length === palabrados.length){
    return "Las palabras tienen la misma longitud"
}else{

    return "Las palabras no tienen la misma longitud"

} 


let palabras = (palabrauno.length == palabrados.length) ? "Tienen la misma longitud" : "No tiene la misma longitud"

//console.log(camisa.marca);


const vocales = (palabra) => {
    let acumulador = 0
    for (let i = 0;  i  < palabra.length; i++){
        if([i] == a) {
        acumulador ++ 
         }

       }
       return acumulador 

    }

//let resultado = palabra(Agua)
//console.log(resultado)


const voales2 = (palabras2) => {
    let acumulador = 0
    for (let i = 0; i < palabras2.length; i++)
        if("aeiou" .includes(palabra2.toLowerCase[i]))
            acumulador ++
        return acumulador



const vocales3 = (palabras3) =>{
    let contador = 0
    let vocales = [ "a","e","i","o","u","A","E",];
    for (let i = 0; i < palabras3.length; i++)
        for(let)


    }

}  

//let resultado = palabra(Agua)
//console.log(resultado)

let carro = ('marca': 'Toyota', 'modelo': 'Turbo', 'anio': 2023)
console.log(carro[marca]);


let carro2 = (´mrca´: ´Toyota´, ´modelo´: ´Turbo´, ´anio´: 2023)
console.log(carro2['']);

//Simular un Estacionamiento 

const vehiculo ={
    marca: "kia",
    anio: 2020,
    modelo: "sorento",
}
console.log(vehiculo);

const vehiculo ={
    marca: "toyota",
    anio: 2010,
    modelo: "hilux",
}
console.log(vehiculo);

const vehiculo ={
    marca: "chevrollette",
    anio: 2019,
    modelo: "Dmax",
}
console.log(vehiculo);

const vehiculo ={
    marca: "VolgeWawen",
    anio: 2015,
    modelo: "Amarok",
}
console.log(vehiculo);

const vehiculo ={
    marca: "Peugot",
    anio: 2008,
    modelo: "SUV",
}
console.log(vehiculo);

function carro5 (marca, modelo, anio){
this. marca = marca;
this. modelo = modelo;
this. anio = anio;

    }
carro6 = new carro("Audi", "Q5", "2025")


function celular (marca, modelo, anio, color, precio){
    this. marca = marca;
    this. modelo = modelo;
    this. anio = anio; 
    this. color = color;

}

let celular1 = new celular("Apple","Iphone13", 2022, "Negro", 600)
let celular2 = new celular("Samsung","Sultra23", 2022, "Negro", 500)
let celular3 = new celular("Infinix","Gt30pro", 2022, "Negro", 380)
let celular4 = new celular("RedMagic","S11", 2022, "Blanco", 750)

const celulres = [celular1,celular2,celular3,celular4]; 

const costoTotal (celulares) => {
    let acumulador = 0
    for (let i = 0; i< celulares.length; i++){
        acumulador = acumulador + celulres[i]['precio']

        }
    }

