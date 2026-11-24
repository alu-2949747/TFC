
let maindeldocumento=document.getElementById("formulario");
//Variables para cargar en pantalla nombre y photo, aunque la foto ahora mismo son placeholder
//let botoninicio=document.getElementById("inicio"); es posible que esto no me sirva
let mandarconf=document.getElementById("enviof");
let nombre=document.getElementById("nombree");
let contrasenaa=document.getElementById("contrasenaa");
let msgerror=document.getElementById("errornombreycontrasena")

let nameusuario="";
let fotousuario="";

function verificarInicio(){
    fetch("servidor/api/auth.php")
    .then(response=>{
        if(response.ok){
        return response.json();
        }else{
            throw new Error("Los datos no llegaron bien")
        }
    })
    .then(datosusuario=>{
        if(datosusuario.verificador){
            nameusuario=datosusuario.nombre;
            maindeldocumento.innerHTML="<h1>Ya estás logueado, te redirigemos a la página principal</h1>";
            setTimeout(() => {
            window.location.href = "main.html";    
            }, 5000);
        }else{
        }
    })
    .catch(error=>{
        console.error("error de inicio de sesión", error);
    });
}


function mirarInicio(){
let mailenvio=new FormData();
mailenvio.append("nombre", nombre.value);
mailenvio.append("contrasena", contrasenaa.value);
    fetch("servidor/api/iniciosesion.php",{
            method: "POST",
            body: mailenvio
    })
    .then(response=>{
        if(response.ok){
           return response.json()
        }else{

        }
    })
    .then(datos=>{
        //tengo que mirar de alguna forma si me viene un mail, es la forma de confirma que el mail no es válido porque ya está registrado
        if(datos.ok){
            console.log("Buen inicio de sesión");

                //Podemos mostrar un mensaje si hay tiempo de carga y luego redirecionar.
            // Redirige al usuario a Google
            window.location.href = "main.html";
        }else{
            console.error(datos.error);
            msgerror.textContent=" Nombre o contraseña equivocada.";
        }
    })
    .catch(error=>{
        console.error(error)
    })
}

mandarconf.addEventListener("submit", function(eve){
    eve.preventDefault();
    mirarInicio();

    /* Esto lo pongo en comentario para no perderlo, pero al ser un fetch (asincrono) lo tengo que poner dentro del .then
    if(resultadofecht){
        emailerror.textContent = 'El email ya está registrado';
        emailerror.style.display = 'block';
    }else{
        formularioco.submit();//Tenemos que mandar un mensaje para que el usuario sepa que ese email está usado.
    }*/
})


verificarInicio();


