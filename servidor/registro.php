<?php

include "bdgeneral.php";

$nombre=$_POST["nombre"];
$correo=$_POST["mail"];
$pws=password_hash($_POST["contrasena"], PASSWORD_DEFAULT) ;

$stmt = $mysqli->prepare('INSERT INTO usuarios (nombre, correo, contrasena) VALUES (?, ?, ?)');
$stmt->bind_param('sss', $nombre, $correo, $pws);        // 'i' = integer, un solo ?
$stmt->execute();

$resultado = $stmt->get_result();






