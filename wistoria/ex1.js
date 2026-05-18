
const prompt = require("prompt-sync")();

let nome = prompt(" digite seu nome: ");


let idade = Number(prompt("digite sua idade: "));

if(idade >= 18){
    console.log( nome + " vocé é maior de idade");
    }else if (idade < 18){
    console.log( nome + " vocé é menor de idade");
    }