
//Este fetch y estas variables son las que se usan en todos las paginas, verifican si el usuario está logueado. Según en la página que se use tiene que dar 
//diferentes procedimientos. En inicio de sesión y registrarse se debe resolver como no iniciado, si se inicia hay que no dejar al usuario hacer cosas, incluso
//si hace cosas hay que hacer en los php de login y regristrarse un limpieza de la sesión iniciada, por si acaso.

let nameusuario="";
let fotousuario="";
let sesioniniciada=false;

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


//este fecht es que se utilizaria para coger los datos y crear las plantas como articulos
let lienzo=document.getElementById("lienzo")

function cogerDatos() {
    fetch(servidor/conectarbasededatos.php)
    .then(response=>{
    if(response.ok){
      return response.json();
    }else{
        throw new Error("Los datos no llegaron bien");
    }
})
    .then(listadePlantas=>{
        /*
        for (const element of listadePlantas) {
            let tarjeta=document.createElement("div");
            let fototarjeta=document.createElement("img");
            let nombretarjeta=document.createElement("p");
            let emotarjeta=document.createElement("p");
            fototarjeta.setatributte("src", element.foto);
            tarjeta.appendchild(fototarjeta);
            nombretarjeta.textContent=element.nombre;
            tarjeta.appendchild(nombretarjeta);
            emotarjeta.innerHTML=element.emoticonos;
            tarjeta.appendchild(emotarjeta);
        }*/
       //Todo lo que está comentado es una idea aproximada de lo que voy a tener que hacer para crear las tarjetas a partir del fetch
       //cogiendo los datos desde la BD.
    })
    .catch(error=>{
        console.error(error);
    });
}



//Hay que hacer un último fetch, sobre la página de las platillas. Ese fetch manda un id y se hace un select con el id especifico de la plata que se quiere mostrar, luego 
//vuelca los datos que le da el servidor que provienen de la BD en los campos correctos.


//Vamos a hacer el código conjunto para esconder botones y mostrar otros botones si está iniciada la sesión. También tendriamos que redirigir
//y esconder los formularios para que no se pueda intentar iniciar o registrarte si tienes la sesión iniciada.
let boton1=document.getElementById();
let boton2=document.getElementById();
let boton3=document.getElementById();
let boton4=document.getElementById();
let divbotones=document.getElementById();


//logueado es una variable boleana, se rellena desde las cookie que se cargan del fetch que mira si hay loguin o no.
if(logueado){
divbotones.removechild(boton1);
divbotones.removechild(boton2);
divbotones.appendchild(boton3);
divbotones.appendchild(boton4);
}

//Este código es de ejemplo, luego tengo que reemplazarlo por el código real



//El siguiente código es solo para las páginas de registro e inicio de sesión cuando ya tienes la cuenta iniciada, en teoría solo se puede acceder por url
//ya que no voy a dejar enlaces a la vista cuando tengas iniciada la sesión

let cogerform=document.getElementById();
if(logueado){
let textonuevo="Ya estás logueado, se te redirigirá en 5 segundo a la página principal. Para loguearte con otra cuenta primero cierra sesión en tu perfil";
let nuevohijo=document.createElement("h1");

nuevohijo.textContent=textonuevo;

cogerform.replaceChildren(nuevohijo);
}
//El código para ambos es el mismo, solo cambia el id del form. se debe insertar en los html concretos, un archivo de js, aunque puedan compartirlo. Por ejemplo podemos
//hacer un if, y cambiar el objetivo del id si no se obtiene id con el nombre sugerido, también podemos hacer el form con el mismo id.




//Veririficar Login
let resultadodeinicio=false;

function mirarInicio(){
    fetch(servidor/iniciodeSesion.php)
    .then(reponse=>{
        if(response.ok){
            reponse.json
        }else{

        }
    })
    .then(mailususuario=>{
        //tengo que mirar de alguna forma si me viene un mail, es la forma de confirma que el mail no es válido porque ya está registrado
        if(mailususuario){
            console.log("Buen inicio de sesión");
            resultadodeinicio=true;
        }else{
            console.log("mal inicio de sesión");
        }
    })
    .catch(error=>{
        console.error(error)
    })
}