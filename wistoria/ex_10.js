const prompt = require("prompt-sync")();

let usuario = prompt("digite o usuario: ")

let senha = prompt("digite a senha: ")

if(usuario == "admin" && senha == "1234") {
    console.log("login realizado com sucesso")
} else {
    console.log("usuario ou senha incorretos")
}