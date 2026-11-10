//const { createElement } = require("react");
let lienzo=document.getElementById("lienzo")
let direccion="plantilla.html?id=";

//Variables para comprobar inicio de sesión
let nameusuario="";
let fotousuario="";
// esto solo me sirve para hcaer comprobaciones sin la parte servidor, luego puedo traer del fetch el id del usuario
let sesioniniciada=true;
let boton1=document.getElementById("iniciosesion");
let divbotones=document.getElementById("botonesnav");



/*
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
        if(usuario.id){
            nameusuario=usuario.name;
            fotousuario=usuario.photo;
        }else{

        }
    })
    .catch(error=>{
        console.error("error de inicio de sesión")
    });
}
*/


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

let listita=[
    { nombre: "cactus", foto: "assets/nenufar victoria.jpg", emoticonos: "fácil", id: 3},
    { nombre: "rosa", foto: "assets/nenufar victoria.jpg", emoticonos: "fácil", id: 1 },
    { nombre: "linfa", foto: "assets/nenufar victoria.jpg", emoticonos: "medio", id: 2 },
    { nombre: "melocotón", foto: "assets/nenufar victoria.jpg", emoticonos: "difícil", id: 4 },
    { nombre: "melocotón", foto: "assets/nenufar victoria.jpg", emoticonos: "difícil", id: 5 },
    { nombre: "melocotón", foto: "assets/nenufar victoria.jpg", emoticonos: "difícil", id: 36 },
    { nombre: "melocotón", foto: "assets/nenufar victoria.jpg", emoticonos: "difícil", id: 38 },
    { nombre: "melocotón", foto: "assets/nenufar victoria.jpg", emoticonos: "difícil", id: 34 },
    { nombre: "melocotón", foto: "assets/nenufar victoria.jpg", emoticonos: "difícil", id: 37 },
    { nombre: "melocotón", foto: "assets/nenufar victoria.jpg", emoticonos: "difícil", id: 39 },
    { nombre: "melocotón", foto: "assets/nenufar victoria.jpg", emoticonos: "difícil", id: 10 },

]


    if(sesioniniciada){



//logueado es una variable boleana, se rellena desde las cookie que se cargan del fetch que mira si hay loguin o no.

//Ahora mismo está hecho sin el fetch

let boton3=document.createElement("a");
boton3.setAttribute("href", "gestionusuario.html")
boton3.innerHTML="<li>gestion de usuario</li>";
divbotones.removeChild(boton1);
divbotones.appendChild(boton3);
}

        for (const element of listita) {
            let tarjeta=document.createElement("div");
            let fototarjeta=document.createElement("img");
            let nombretarjeta=document.createElement("p");
            let emotarjeta=document.createElement("p");
            let enlace=document.createElement("a");
            tarjeta.classList.add("tarjeta");
            enlace.setAttribute("href", direccion + element.id);
            fototarjeta.setAttribute("src", element.foto);
            enlace.appendChild(fototarjeta);
            tarjeta.appendChild(enlace);
            nombretarjeta.textContent=element.nombre;
            tarjeta.appendChild(nombretarjeta);
            emotarjeta.innerHTML=element.emoticonos;
            tarjeta.appendChild(emotarjeta);
            lienzo.appendChild(tarjeta);
        }