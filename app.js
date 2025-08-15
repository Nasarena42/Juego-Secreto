
let numeroSecreto = 0;
let intentos = 0;

let listaNumerosSorteados = [];
let numeroMaximo = 10;

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}


function verificarIntento() { //declaro la funcion 
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    console.log(intentos);

    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `Acertaste el numero ${intentos} ${(intentos == 1) ? 'intento' : 'intentos'} `)

        document.getElementById('reiniciar').removeAttribute('disabled'); //activa el boton para un nuevo juego
    }
    else {
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p', 'El numero es menor')
        }
        else {
            asignarTextoElemento('p', 'El numero es mayor')
        }

        intentos++;
        limpiarCaja();
    }


    return;
}

function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';

}

function generarNumeroSecreto() {
   let numeroGenerado = Math.floor(Math.random() *numeroMaximo) + 1;

   console.log(numeroGenerado);
   console.log(listaNumerosSorteados);

   //Si ya sorteamos todos los numeros
    if(listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento('p',"Ya se sortearon todos los numeros posibles");
    }
    else{
     //Si el numero generado esta incluido en la lista
   if (listaNumerosSorteados.includes(numeroGenerado)) { //Si esta generado entra a la lista
    return generarNumeroSecreto ();
    }
    else{
    listaNumerosSorteados.push(numeroGenerado) //No esta generado, se agrega
    return numeroGenerado;
   }
 }

}
function condicionesIniciales() {
    asignarTextoElemento('h1', 'JUEGO DEL NUEMERO SECRETO');
    asignarTextoElemento('p', `Indica  un numero del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego() {
    //limpiar la caja para un nuevo juego
    limpiarCaja();
    //indicar mensaje de intervalo de numero
    //genera numero aleatorio
    //inicializar el numero de intentos
    condicionesIniciales();
    //deshabilitar el boton de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled', 'true')
}

condicionesIniciales();
