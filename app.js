let numeroSecreto = 0;
let intentos = 1;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
   let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);
   if (numeroUsuario === numeroSecreto) {
         asignarTextoElemento('p', `Acertaste el numero en ${intentos} ${intentos === 1 ? 'intento' : 'intentos'}`);
         document.getElementById('reiniciar').disabled = false;
    }else if (numeroUsuario < numeroSecreto) {
         asignarTextoElemento('p', "El numero secreto es mayor");
    }else {
         asignarTextoElemento('p', "El numero secreto es menor");
    }
    intentos++;
    limpiarCaja();
}

function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;
    //Si el numero generado esta incluido en la lista
    if(listaNumerosSorteados.length === numeroMaximo) {
        asignarTextoElemento('p', 'Ya se agotaron todos los numeros, reiniciando la lista');
        listaNumerosSorteados = [];
    }else {
        if(listaNumerosSorteados.includes(numeroGenerado)) {
            //Llamar a la funcion de nuevo
            return generarNumeroSecreto();  //Recursividad
        //Si no esta incluido, lo agregamos a la lista
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales() {
    asignarTextoElemento('h1', "Juego del numero secreto!");
    asignarTextoElemento('p', `Indica un numero entre 1 y ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego() {
    //Limpiar caja
    limpiarCaja();
    //Indicar mensaje de intervalo de numeros
    //Generar nuevo numero secreto
    //Inicializar intentos
    condicionesIniciales();
    //Deshabilitar boton reiniciar
    document.getElementById('reiniciar').disabled = true;

}

condicionesIniciales();