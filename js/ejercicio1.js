//ejercicio 1: uso de una funcion anónima y el evento click.

//seleccionamos el boton mediante su id y utilizamos 
//addEventListener() para ejecutar una funcion cuando se haga click.

document.getElementById("botonSumar").addEventListener("click", function (event) {

    // evitamos el comportamiento predeterminado del formulario,
   // como enviar los datos y recargar la pagina.
    event.preventDefault();

    // obtenemos los valores ingresados por el usuario en los campos n1 y n2.
    // un input siempre entrega su valor como texto, aunque sea tipo "number".
    // usamos parsefloat() para convertirlo en un número: a diferencia parseint(),
    // no recorta los decimales (parseFloat("2.5") da 2.5, parseint("2.5")daria 2).
    
    let valor1= parseFloat(document.getElementById("n1").value);
    let valor2= parseFloat(document.getElementById("n2").value);

    //verificamos si alguno de los valores ingresados no es un numero valido.
    //isNaN() devuelve true cuando el resultado de la conversión no es un número;
    //esto también detecta un campo vacio, porque parsefloat("") da NaN.

    if (isNaN(valor1) || isNaN(valor2)) {

        // mostramos un mensaje para solicitar que se ingresen los dos números.
        alert("escribe los dos numeros.");

        // detemos la ejecución de la función  para evitar continuar.
        return;

    } else {
        // sumamos los dos valores y mostramos el resultado en una ventana emergente.
        alert(`suma: ${valor1 + valor2}`);
    }
});