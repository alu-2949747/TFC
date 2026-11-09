let parafetch=window.location.search;
//Recolectar id del sideboard
let sidebescondido=document.getElementById("sidebescondido");
let sidebbot=document.getElementById("botonsid");
//id de la url
let parametroid=new URLSearchParams(parafetch);

//variable de ayuda
let lacosa="";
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

let listita=[
    { nombre: "cactus", foto: "assets/nenufar victoria.jpg", estrellas:1, humedad: 2, id: 3, descripcion:"de prueba 1"},
    { nombre: "rosa", foto: "assets/nenufar victoria.jpg", estrellas:2, humedad: 2, id: 1, descripcion:"de prueba 12"},
    { nombre: "linfa", foto: "assets/nenufar victoria.jpg", estrellas:3, humedad: 5, id: 2, descripcion:"de prueba 13"},
    { nombre: "melocotón", foto: "assets/nenufar victoria.jpg", estrellas:4, humedad: 2, id: 4, descripcion:"de prueba 14" },
    { nombre: "melocotón", foto: "assets/nenufar victoria.jpg", estrellas:5, humedad: 1, id: 5, descripcion:"de prueba 146" },
    { nombre: "melocotón", foto: "assets/nenufar victoria.jpg", estrellas:2, humedad: 3, id: 36, descripcion:"de prueba 15" },
    { nombre: "melocotón", foto: "assets/nenufar victoria.jpg", estrellas:3, humedad: 4, id: 38, descripcion:"de prueba 12" },
    { nombre: "melocotón", foto: "assets/nenufar victoria.jpg", estrellas:1, humedad: 1, id: 34, descripcion:"de prueba 13" },
    { nombre: "melocotón", foto: "assets/nenufar victoria.jpg", estrellas:5, humedad: 3, id: 37, descripcion:"de prueba 112" },
    { nombre: "melocotón", foto: "assets/nenufar victoria.jpg", estrellas:4, humedad: 4, id: 39, descripcion:"de prueba 145" },
    { nombre: "melocotón", foto: "assets/nenufar victoria.jpg", estrellas:1, humedad: 5, id: 10, descripcion:"de prueba 132" },

]

for (const element of listita) {
    if(element.id==parafetch){
        lacosa=element;
    }
}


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

console.log(parametroid.get("id"));

//Para podre hacer bien la pagina usandola de plantilla y cogiendo datos desde la base de datos con fetch debemos coger las partes del div que 
//corresponde con cada dato, una vez que las tengamos podemos escribir en esa parte incluso en el .then.

let fotoplanta=document.getElementById("foto");
let nombreplanta=document.getElementById("divnombre");
let emoticonosplanta=document.getElementById("divemoticono");
let descripcionplanta=document.getElementById("divdescripcion");


//Esto lo voy a borrar, se tiene que hacer en el fetch, esto solo es una prueba

        nombreplanta.textContent=lacosa.nombre;
        fotoplanta.setAttribute("src", lacosa.foto);
        descripcionplanta.textContent=lacosa.descripcion;
        pintarEstrellas(emoticonosplanta, lacosa.estrellas);
        pintarHumedad(emoticonosplanta, lacosa.humedad);



function cogerDatos() {
    fetch("servidor/conectarbasededatos.php?id=" + parafetch)
    .then(response=>{
    if(response.ok){
      return response.json();
    }else{
        throw new Error("Los datos no llegaron bien");
    }
})
    .then(listadePlantas=>{
        nombreplanta.textContent=listadePlantas.nombre;
        fotoplanta.setAttribute("src", listadePlantas.foto);
        descripcionplanta.textContent=listadePlantas.descripcion;
        pintarEstrellas(emoticonosplanta, listadePlantas.estrellas);
        pintarHumedad(emoticonosplanta, listadePlantas.humedad);
        //Copiamos o bien el objeto que queremos con el id o todo json
    })
    .catch(error=>{
        console.error(error);
    });
}


botonsid.addeventlistener("click", function(ev){
    if(sidebescondido.hasclass("escondiddo")){

    }else{
        //aquí le damos la clase escondido para que se esconda, dado que al ser else es que se está mostrando
    }

})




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