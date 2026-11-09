<?php

session_start();

include "bdgeneral.php";

//Hay que iniciar la variable de login en seasson

$name=$_POST["nombre"];
$pass=$_POST["contrasena"];

//necesitamos 


$stmt=$mysqli->prepare("SELECT nombre, id, contrasena, photo from usuarios WHERE nombre= ?");
$stmt->bind_param("s", $name);
$stmt->execute();

$resultado=$stmt->get_result();
$credenciales=$resultado->fetch_assoc();


if ($credenciales === null || !password_verify($psw, $credenciales['contrasena'])) {
    http_response_code(401);
    echo json_encode(['ok' => false, 'error' => 'Usuario o contraseña incorrectos']);
}else{
$_SESSION['usuarioid']=$credenciales['id'];
$_SESSION["usuarionombre"]=$credenciales["nombre"];
$_SESSION["usuariofoto"]=$credenciales["photo"];

echo json_encode(['ok' => true, 'redirect' => 'main.html']);
}


/*
if(password_verify($pass, $credenciales["contrasena"])){
    //aquí le damos a una variable que la contraseña es válida
    $_SESSION["name"]=$name;
    $_SESSION["id"]=$credenciales["id"];
    $_SESSION["photo"]=$credenciales["photo"];

}else{
    //aquí la variable obtiene que la contraseña no coincide
}
*/


