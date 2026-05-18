const prompt = require("prompt-sync")();

let numero = Number(prompt("digite o seu numero"))

if(numero > 0) {
    console.log("seu numero positivo")
} else if (numero < 0){
    console.log("numero negativo")
} else {
    console.log("numero é zer")
}
