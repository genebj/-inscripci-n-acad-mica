const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", async function(event){

    event.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let matricula = document.getElementById("matricula").value.trim();
    let carrera = document.getElementById("carrera").value;
    let correo = document.getElementById("correo").value.trim();

    if(nombre=="" || matricula=="" || carrera=="" || correo==""){

        document.getElementById("mensaje").innerHTML="Debe completar todos los campos.";
        document.getElementById("mensaje").style.color="red";
        return;

    }

    const respuesta = await fetch("http://localhost:3000",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            nombre,
            matricula,
            carrera,
            correo
        })

    });

    const datos = await respuesta.json();

    document.getElementById("mensaje").innerHTML=datos.mensaje;
    document.getElementById("mensaje").style.color="green";

});