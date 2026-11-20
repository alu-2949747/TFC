
let maindeldocumento=document.getElementById("formulario");
let emailerror=document.getElementById("errorm");
let mandarconf=document.getElementById("enviof");
let mail=document.getElementById("mmail");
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
            fotousuario=datosusuario.foto;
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


//Tengo que hacer un fetch para mirar si el correo está ya registrado
function mirarCorreo(){
    let mailenvio=new FormData();
    mailenvio.append("mail", mail.value);
    fetch("servidor/api/buscarusuario.php", {
        method: "POST",
        body: mailenvio
    })
    //Tengo que construir un fetch que mande el correo que es lo que se
    //mira en la api
    .then(response=>{
        if(response.ok){
            return response.json()
        }else{

        }
    })
    .then(mailususuario=>{
        //tengo que mirar de alguna forma si me viene un mail, es la forma de confirma que el mail no es válido porque ya está registrado
        if(mailususuario){
            console.log("El email está registrado");
                    emailerror.textContent = 'El email ya está registrado';
                    emailerror.style.display = 'block';
                
        }else{
            mandarconf.submit();//Tenemos que mandar un mensaje para que el usuario sepa que ese email está usado.
            console.log("El email no está registrado, todo ha ido bien");
        }
    })
    .catch(error=>{
        console.error(error)
    })
}

//Tengo que validar datos antes de enviarselo al servidor

mandarconf.addEventListener("submit", function(eve){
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

verificarInicio();
