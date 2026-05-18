const prompt = require("prompt-sync")();
 
let nota = Number(prompt("digite sua nota"))

if (nota > 7){
    console.log("aprovado")
}else if(nota < 7){
    console.log("reprovado")
}