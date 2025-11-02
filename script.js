// Funcion de agregar numeros 
 function agregar(valor){
    document.getElementById('pantalla').value +=valor;
}


// Funcion de borrar
function borrar(){
    document.getElementById('pantalla').value = ''
}

// Funcion de resultado
function resultado(){
    const valorResultado = document.getElementById('pantalla').value;
    const total = eval(valorResultado);

    document.getElementById('pantalla').value = total;
}
 

