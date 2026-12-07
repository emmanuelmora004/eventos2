//ejercicio 3: funcion anonima con el evento submit.

//ahora escuchamos el formulario completo, no el botón.
document.getElementById("formulario").addEventListener("submit", function(event) {

    //impedimos que el formulario recargue la pagina.
    event.preventDefault();

    //el navegador ya reviso required: aqui los campos tienen valor
    let numero1 = Number(document.getElementById("num1").value);
    let numero2 = Number(document.getElementById("num2").value);


    alert(`multiplicacion: ${numero1 * numero2}`);


});