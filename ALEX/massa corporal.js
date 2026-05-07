let peso = 90
let altura = 2

let IMC = (peso / (altura * altura))

console.log(IMC)

if (1 && IMC < 15)
    console.log("peso pena")
else
    if (15 && IMC < 30)
        console.log("peso médio")
    else
        if (IMC > 30  )
            console.log("peso pesado")
