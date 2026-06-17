const SALUDO = () => {
    return "hola como estas";
}

const suma = (a, b) => {
    return a + b;
}

const flecha = () => {

}
const arreglo = (a) => {
    for (let i = 0; i < a.length; i++) {
    }
    return a;
}

const notas = (a,b,c) => {
    return (a + b + c) / 3;
}

const presentacion = (a,b) => {
    return `Tu nombre es ${a} y tu edad es ${b}`;
}

const pen = (a) => {
    let pares= [];
    for (let i = a.length -1; i>= 0; i--) {
        pares.push(a[i]);
    }
    return pares;
}



const multi = (tabla) => {
    let resultado = [];
    for (let i = 0; i < tabla.length; i++) {
        resultado.push(tabla[i]*2);
    }
    return resultado;
}

let resultado = pen([1,2,3,4,5,6,7,8,9,10]);
console.log(resultado);
