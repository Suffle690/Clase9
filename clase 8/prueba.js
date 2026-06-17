const pruebaUno = [6,5,4,3,2,1];
const pruebaDos = ["juan", "pedro", "maria", "carlos", "luis"];
const pruebaTres = ["Matematicas", "Ingles", "Historia", "Geografia", "Biologia"];


const existeFisica = pruebaTres.some(m => m.toLowerCase() === "fisica");
const menorCinco = pruebaUno.every(menor => menor < 5);
const orden = pruebaDos.sort();
const ordenDos = pruebaUno.sort((z,b) => z - b);
const saludo = pruebaDos.forEach(n => console.log(`Hola ${n}`));
console.log(existeFisica);
console.log(menorinco);
console.log(orden);
console.log(ordenDos);




const numero = (a) =>{
    return a

    }
let resultado = numero(5);
console.log(resultado);

const numeroDos = pruebaDos.filter(n => n.length > 5);
const numeroDos = pruebaDos.map(n => n.length * 2);
console.log(numeroDos);





const numeroTresArreglo = [1,2,3,4,5];
const numeroTres = numeroTresArreglo.filter(n => n%3 === 0).map(n => n*2);





let resultado = numeroTres;
console.log(numeroTres);
