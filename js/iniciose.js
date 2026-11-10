let sesioniniciada=true;
let maindeldocumento=document.getElementById("formulario");

function mirarInicio(){
    fetch("servidor/iniciodeSesion.php")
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

if(sesioniniciada){
maindeldocumento.innerHTML="<h1>Ya estás logueado, te redirigemos a la página principal</h1>";
setTimeout(() => {
window.location.href = "main.html";    
}, 5000);
}
