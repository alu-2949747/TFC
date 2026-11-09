
let maindeldocumento=document.getElementById("formulario");
let emailerror=document.getElementById("errorm");
let formularioco=document.getElementById("envio");
let mail=document.getElementById("mmail");
//Aquí tengo que crear un objeto FormData let mailenvio=new FormData();
let sesioniniciada=true;

/*

let nameusuario="";
let fotousuario="";
let boton1=document.getElementById("iniciosesion");
let divbotones=document.getElementById("botonesnav");


todo este bloque es lo que usaremos para crear el inicio de sesión
function verificarInicio(){
    fetch(servidor/apir/auth.php)
    .then(response=>{
        if(response.ok){
        return response.json();
        }else{
            throw new Error("Los datos no llegaron bien")
        }
    })
    .then(datosusuario=>{
        if(usuario.logueado){
            nameusuario=usuario.name;
            fotousuario=usuario.photo;
            sesioniniciada=true;
        }else{

        }
    })
    .catch(error=>{
        console.error("error de inicio de sesión")
    });
}
*/

//Tengo que hacer un fetch para mirar si el correo está ya registrado
function mirarCorreo(){
    fetch("servidor/buscarusuario.php", {
        method: "POST",
        body: mailenvio
    })
    //Tengo que construir un fetch que mande el correo que es lo que se
    //mira en la api
    .then(reponse=>{
        if(response.ok){

        }else{

        }
    })
    .then(mailususuario=>{
        //tengo que mirar de alguna forma si me viene un mail, es la forma de confirma que el mail no es válido porque ya está registrado
        if(mailususuario.email){
            console.log("El email está registrado");
                    emailerror.textContent = 'El email ya está registrado';
                    emailerror.style.display = 'block';
                
        }else{
            formularioco.submit();//Tenemos que mandar un mensaje para que el usuario sepa que ese email está usado.
            console.log("El email no está registrado, todo ha ido bien");
        }
    })
    .catch(error=>{
        console.error(error)
    })
}

//Tengo que validar datos antes de enviarselo al servidor

formularioco.addEventListener("submit", function(eve){
    eve.preventDefault();
    mirarCorreo();

    /* Esto lo pongo en comentario para no perderlo, pero al ser un fetch (asincrono) lo tengo que poner dentro del .then
    if(resultadofecht){
        emailerror.textContent = 'El email ya está registrado';
        emailerror.style.display = 'block';
    }else{
        formularioco.submit();//Tenemos que mandar un mensaje para que el usuario sepa que ese email está usado.
    }*/
})
//Voy a usar el invalid por defecto, este usa el título como burbuja. Luego el que tengo que usar en js es el submit, ahí preventdefault y mandamos fetch



if(sesioniniciada){
maindeldocumento.innerHTML="<h1>Ya estás logueado, te redirigemos a la página principal</h1>";
setTimeout(() => {
window.location.href = "main.html";    
}, 5000);
}

