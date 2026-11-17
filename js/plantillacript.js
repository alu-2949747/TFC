let parafetch=window.location.search;
//Recolectar id del sideboard
let sidebescondido=document.getElementById("sidebescondido");
let sidebbot=document.getElementById("botonsid");
//id de la url
let parametroid=new URLSearchParams(parafetch);
let iddirecta=parametroid.get("id");
//Variable para el iniciio de sesión
let nameusuario="";
let fotousuario="";
//variable de ayuda
let lacosa="";


//Para podre hacer bien la pagina usandola de plantilla y cogiendo datos desde la base de datos con fetch debemos coger las partes del div que 
//corresponde con cada dato, una vez que las tengamos podemos escribir en esa parte incluso en el .then.

let fotoplanta=document.getElementById("foto");
let nombreplanta=document.getElementById("divnombre");
let emoticonosplanta=document.getElementById("divemoticono");
let descripcionplanta=document.getElementById("divdescripcion");



function pintarEstrellas(contenedor, llenas) {
    for (let i = 0; i < 5; i++) {
        const span = document.createElement('span');
        span.className = i < llenas ? 'ant-design--star-filled' : 'akar-icons--star';
        contenedor.appendChild(span);
    }
        contenedor.appendChild(document.createElement('br'));
}

function pintarHumedad(contenedor, llenas) {
    for (let i = 0; i < 5; i++) {
        const span = document.createElement('span');
        span.className = i < llenas ? 'boxicons--water-drop-fill' : 'boxicons--water-drop';
        contenedor.appendChild(span);
    }
}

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

//Esto es una comprobación para ver si coge bien la id
console.log(iddirecta);

function cogerDatos() {
    fetch("servidor/api/relleno.php?id=" + iddirecta)
    .then(response=>{
    if(response.ok){
      return response.json();
    }else{
        throw new Error("Los datos no llegaron bien");
    }
})
    .then(listadePlantas=>{
        let fotito=document.createElement("img");
        nombreplanta.textContent=listadePlantas.nombre;
        fotito.setAttribute("src", listadePlantas.foto);
        fotoplanta.appendChild(fotito);
        descripcionplanta.textContent=listadePlantas.descripcion;
        pintarEstrellas(emoticonosplanta, listadePlantas.estrellas);
        pintarHumedad(emoticonosplanta, listadePlantas.humedad);
        //Copiamos o bien el objeto que queremos con el id o todo json
    })
    .catch(error=>{
        console.error(error);
    });
}


verificarInicio();


cogerDatos();

/*

botonsid.addeventlistener("click", function(ev){
    if(sidebescondido.hasclass("escondiddo")){

    }else{
        //aquí le damos la clase escondido para que se esconda, dado que al ser else es que se está mostrando
    }

})

*/


/*Tengo que guardar el id en una variable, el fetch me sacará todas las plantas
y o bien saco toda la lista o bien solo saco del fetch el objeto planta con todo lo que 
necesito para rellenar las partes que necesito.


ejemplo de función para hacer los emoticonos
function pintarEstrellas(contenedor, llenas) {
    for (let i = 0; i < 5; i++) {
        const span = document.createElement('span');
        span.className = i < llenas ? 'ant-design--star-filled' : 'akar-icons--star';
        contenedor.appendChild(span);
    }
        contenedor.appendChild(document.createElement('br'));
}

function pintarHumedad(contenedor, llenas) {
    for (let i = 0; i < 5; i++) {
        const span = document.createElement('span');
        span.className = i < llenas ? 'boxicons--water-drop-fill' : 'boxicons--water-drop';
        contenedor.appendChild(span);
    }
}


*/
