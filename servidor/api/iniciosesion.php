<?php

session_start();

include "bdgeneral.php";

//Hay que iniciar la variable de login en seasson

$name=$_POST["nombre"];
$contrasena=$_POST["contrasena"];

$stmt=$mysqli->prepare("SELECT nombre, id, contrasena, photo from usuarios WHERE nombre= ?");
$stmt->bind_param("s", $name);
$stmt->execute();

$resultado=$stmt->get_result();
$credenciales=$resultado->fetch_assoc();


if ($credenciales === null || !password_verify($contrasena, $credenciales['contrasena'])) {
    echo json_encode(['ok' => false, 'error' => 'Usuario o contraseña incorrectos']);
}else{
$_SESSION['usuarioid']=$credenciales['id'];
$_SESSION["usuarionombre"]=$credenciales["nombre"];
$_SESSION["usuariofoto"]=$credenciales["photo"];

echo json_encode(['ok' => true]);
}

