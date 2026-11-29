<?php


include "../bdgeneral.php";


header('Content-Type: application/json; charset=utf-8');

//Se piden las partes que se van a usar en la plantilla
$stmt = $mysqli->prepare('SELECT id, nombre, foto, descripcion, estrellas, humedad FROM plantas2');
$stmt->execute();

$resultado=$stmt->get_result();
$planta=$resultado->fetch_all(MYSQLI_ASSOC);

//Aquí se manda de vuelta a fetch
echo json_encode($planta, JSON_UNESCAPED_UNICODE);



