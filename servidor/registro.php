<?php

include "bdgeneral.php";

$nombre=$_POST["nombre"];
$correo=$_POST["mail"];
$contrasena=password_hash($_POST["contrasena"], PASSWORD_DEFAULT) ;

$nombre=htmlspecialchars($nombre);
$correo=htmlspecialchars($correo);
$contrasena=htmlspecialchars($contrasena);

$stmt = $mysqli->prepare('INSERT INTO usuarios (nombre, correo, contrasena) VALUES (?, ?, ?)');
$stmt->bind_param('sss', $nombre, $correo, $contrasena);        // 'i' = integer, un solo ?
$stmt->execute();

$resultado = $stmt->get_result();

if($resultado){
    header("Location: main.html");
}else{
    header("Location: error.html");
}






