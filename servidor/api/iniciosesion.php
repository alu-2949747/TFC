<?php

session_start();

include "../bdgeneral.php";

header('Content-Type: application/json; charset=utf-8');
//Hay que iniciar la variable de login en seasson

$name=$_POST["nombre"];
$contrasena=$_POST["contrasena"];

$stmt=$mysqli->prepare("SELECT nombre_de_usuario, id, contraseña from usuarios WHERE nombre_de_usuario= ?");
$stmt->bind_param("s", $name);
$stmt->execute();

$resultado=$stmt->get_result();
$credenciales=$resultado->fetch_assoc();


if ($credenciales === null || !password_verify($contrasena, $credenciales['contraseña'])) {
    echo json_encode(['ok' => false, 'error' => 'Usuario o contraseña incorrectos']);
}else{
    
$_SESSION["usuarioid"]=$credenciales["id"];
$_SESSION["usuarionombre"]=$name;

echo json_encode(['ok' => true]);
}

