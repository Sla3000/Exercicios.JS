const prompt = require("prompt-sync")();

let numeros = [12, 45, 7, 89, 23]

let maior = numeros[0]
for(let i = 0; i < numeros.length; i++) {
    if(numeros[i] > maior) {
        maior = numeros[i]
    }
}
console.log(maior)