const btnDiminuir = document.getElementById("btnDiminuir");
const btnAumentar = document.getElementById("btnAumentar");



const contadorTexto = document.getElementById("contador");

let contador = 0;


function habilitarBotao(botao){
   botao.style.backgroundColor = '#45a049'
}
function desabilitarBotao(botao){
    botao.style.backgroundColor = '#ccc'
    botao.style.color = '#131212'


}

function atualizarContador() {
    contadorTexto.textContent = contador;
}

btnAumentar.addEventListener("click", function () {
    if (contador < 10) {
        contador++;
        atualizarContador();

    }
    if(contador == 10){
        // desabilitar botão css ++ 
        desabilitarBotao(btnAumentar)
    }
    if(contador == 1){
         // habilita botão css --
          habilitarBotao(btnDiminuir)
    }

});

btnDiminuir.addEventListener("click", function () {
    
    if (contador > 0) {
        contador--;
        atualizarContador();
    }
    if(contador == 0){
        // desabilitar botão css -- 
        desabilitarBotao(btnDiminuir)
    }
    if(contador == 9){
         // habilita botão css ++
         habilitarBotao(btnAumentar)
    }

});

// Estilização inicial
desabilitarBotao(btnDiminuir)
habilitarBotao(btnAumentar)
