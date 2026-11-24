<?php

include "bdgeneral.php";

$nombre=$_POST["nombre"];
$correo=$_POST["mail"];
$contrasena=password_hash($_POST["contrasena"], PASSWORD_DEFAULT) ;

$nombre=htmlspecialchars($nombre);
$correo=htmlspecialchars($correo);

$stmt = $mysqli->prepare('INSERT INTO usuarios (nombre_de_usuario, contraseña, email) VALUES (?, ?, ?)');
$stmt->bind_param('sss', $nombre, $contrasena, $correo);        
$stmt->execute();

if ($stmt->affected_rows){
    header("location:../main.html");
}





