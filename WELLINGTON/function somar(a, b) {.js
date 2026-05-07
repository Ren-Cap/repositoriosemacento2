function Adicionar() {
    const texto = document.getElementById("meuInput1").value;
    const valor = document.getElementById("meuInput2").value;
    document.getElementById("resultado").innerHTML = parseFloat(texto) + parseFloat(valor);
}

let a = 1
let b = 2

console.log(Adicionar a + b )