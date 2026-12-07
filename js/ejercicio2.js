//ejercicio 2: uso de una funcion con nombre y el evento click

//seleccionamos el boton mediante su id y lo guardamos en la variabe.
let botonRestar = document.getElementById("botonRestar");

//le asignamos el evento click y la funcion que debe ejecutar cuando ocurra.
botonRestar.addEventListener("click", resta);

//declaramos una fuuncion con nombre que recibe el objeto event.
//este objeto proporciona informacion sobre el evento que ocurrio.
function resta(event) {

    event.preventDefault();

    //parseFloat admite decimales (a diferencia de parseInt(), que los recorta)
    //y da NaN si el campo esta vacio
    let valor1=parseFloat(document.getElementById("num1").value);
    let valor2=parseFloat(document.getElementById("num2").value);

    if (isNaN(valor1) || isNaN(valor2)){
        alert("escriba los dos numeros.");
        return;

    }else{
        let resultado = valor1 - valor2;
        alert(`resta: ${resultado}`);
    }


}