// Solicita que o usuário digite um número
let numero = parseInt(prompt("Digite um número para ver a tabuada:"));

// Verifica se o usuário digitou um número válido
if (!isNaN(numero)) {
    console.log(`Tabuada do ${numero}:`);
    for (let i = 1; i <= 10; i++) {
        console.log(`${numero} x ${i} = ${numero * i}`);
    }
} else {
    console.log("Por favor, digite um número válido.");
}