//const { createElement } = require("react");
let lienzo=document.getElementById("lienzo")
let direccion="plantilla.html?id=";

//Variables para comprobar inicio de sesión
let nameusuario="";
let fotousuario="";
//Variable para cambiar los botones en función de estar logueado o no
let boton1=document.getElementById("iniciosesion");
let divbotones=document.getElementById("botonesnav");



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
            console.log("Todo va bien, no estás logueado")
        }
    })
    .catch(error=>{
        console.error("error de inicio de sesión", error);
    });
}



function cogerDatos() {
    fetch("servidor/api/main.php")
    .then(response=>{
    if(response.ok){
      return response.json();
    }else{
        throw new Error("Los datos no llegaron bien");
    }
})
    .then(listadePlantas=>{
        for (const element of listadePlantas) {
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
            emotarjeta.innerHTML=element.estrellas;
            tarjeta.appendChild(emotarjeta);
            lienzo.appendChild(tarjeta);
        }
       //Todo lo que está comentado es una idea aproximada de lo que voy a tener que hacer para crear las tarjetas a partir del fetch
       //cogiendo los datos desde la BD.
    })
    .catch(error=>{
        console.error(error);
    });
}


verificarInicio();
cogerDatos();
/*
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


//logueado es una variable boleana, se rellena desde las cookie que se cargan del fetch que mira si hay loguin o no.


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
        }*/
