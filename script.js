// Contador animado

let valor = 0;
const alvo = 1000;

const contador = document.getElementById("contador");

const animacao = setInterval(() => {

    valor += 10;
    contador.textContent = valor + " ha";

    if(valor >= alvo){
        clearInterval(animacao);
    }

}, 20);