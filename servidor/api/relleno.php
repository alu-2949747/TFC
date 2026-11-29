<?php


include "../bdgeneral.php";




$id=$_GET["id"];

//pasamos el id a entero de forma manual, de get trae siempre un string, lo que daría fallos con bind_param, ya que ahí necesitamos un entero
$id=(int)$id;

header('Content-Type: application/json; charset=utf-8');

//Se piden las partes que se van a usar en la plantilla
$stmt = $mysqli->prepare('SELECT nombre, foto, descripcion, estrellas, humedad, creativec FROM plantas2 WHERE id = ?');
$stmt->bind_param('i', $id);
$stmt->execute();

$resultado=$stmt->get_result();
$planta=$resultado->fetch_assoc();

//Aquí se manda de vuelta a fetch
echo json_encode($planta, JSON_UNESCAPED_UNICODE);





