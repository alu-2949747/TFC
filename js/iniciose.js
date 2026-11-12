
let maindeldocumento=document.getElementById("formulario");
//Variables para cargar en pantalla nombre y photo, aunque la foto ahora mismo son placeholder
let nameusuario="";
let fotousuario="";

function verificarInicio(){
    fetch(servidor/api/auth.php)
    .then(response=>{
        if(response.ok){
        return response.json();
        }else{
            throw new Error("Los datos no llegaron bien")
        }
    })
    .then(datosusuario=>{
        if(usuario.verificador){
            nameusuario=usuario.name;
            fotousuario=usuario.photo;
            maindeldocumento.innerHTML="<h1>Ya estás logueado, te redirigemos a la página principal</h1>";
            setTimeout(() => {
            window.location.href = "main.html";    
            }, 5000);
        }else{

        }
    })
    .catch(error=>{
        console.error("error de inicio de sesión")
    });
}


function mirarInicio(){
    fetch("servidor/api/iniciosesion.php")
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
        }
    })
    .catch(error=>{
        console.error(error)
    })
}

