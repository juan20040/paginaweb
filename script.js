document.getElementById("formulario").addEventListener("submit", function(event){

    event.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;
    let mensaje = document.getElementById("mensaje").value;

    if(nombre === "" || correo === "" || mensaje === ""){
        document.getElementById("resultado").innerHTML = "Por favor complete todos los campos";
        document.getElementById("resultado").style.color = "red";
    }
    else{
        document.getElementById("resultado").innerHTML = "Formulario enviado correctamente";
        document.getElementById("resultado").style.color = "green";
    }

});