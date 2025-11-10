const inputNumero = document.getElementById("inputNumero");
const botones = document.querySelectorAll("button");

let finalizarNumero = false
let valor1 = ''
let valor2 = ''
let total = 0
let operador = ''

inputNumero.textContent = valor1

function manejarInput(valor) {
    if (Number(valor)) {
        finalizarNumero == false ?
            valor1 += valor :
            valor2 += valor
        inputNumero.textContent = finalizarNumero ? valor2 : valor1
        console.log(valor1, operador, valor2)
    } else if (valor == '=') {
        switch (operador) {
            case '+':
                total = Number(valor1) + Number(valor2)
                inputNumero.textContent = total
                valor2 = ''
                break;
            case '-':
                total = Number(valor1) - Number(valor2)
                inputNumero.textContent = total
                break;
            case 'x':
                total = Number(valor1) * Number(valor2)
                inputNumero.textContent = total
                break;
            case '/':
                total = Number(valor1) / Number(valor2)
                inputNumero.textContent = total
                break;

            default:
                break;
        }
    } else if (valor == "c") {
        console.log(valor1)
        valor1 = ''
        valor2 = ''
        total = 0
        finalizarNumero = false
        inputNumero.textContent = total
    } else {
        operador = valor
        finalizarNumero = true
    }
}

botones.forEach((boton) => {
    boton.addEventListener('click', () => manejarInput(boton.value))
})