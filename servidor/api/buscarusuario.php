<?php
//Aquí tenemos que buscar en la base de datos al usuario por los emial, por ejemplo : SELECT * from usuarios where mail = 
include "../bdgeneral.php";

header('Content-Type: application/json; charset=utf-8');


$email=$_POST["mail"];

//Aquí vamos a hacer un execute a la base de datos buscando el usuario por email.


$stmt=$mysqli->prepare("SELECT * from usuarios WHERE email= ?");
$stmt->bind_param("s", $email);
$stmt->execute();

$resultado=$stmt->get_result();
$emailre=$resultado->fetch_assoc();

echo json_encode($emailre, JSON_UNESCAPED_UNICODE);


//El código que voy a poner a continuación es orientativo
/*
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
$mysqli = new mysqli('localhost', 'my_user', 'my_password', 'my_db');
$mysqli->set_charset('utf8mb4');

$id = filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT);
if ($id === null || $id === false) {
    http_response_code(400);
    echo json_encode(['error' => 'ID no válido']);
    exit;
}

$stmt = $mysqli->prepare('SELECT id, nombre, descripcion FROM plantas WHERE id = ?');
$stmt->bind_param('i', $id);        // 'i' = integer, un solo ?
$stmt->execute();

// Opción A: get_result() — más cómodo, devuelve un resultado tipo fetch_assoc
$resultado = $stmt->get_result();
$planta = $resultado->fetch_assoc();   // false si no hay fila

if (!$planta) {
    http_response_code(404);
    echo json_encode(['error' => 'No encontrada']);
    exit;
}

header('Content-Type: application/json; charset=utf-8');
echo json_encode($planta, JSON_UNESCAPED_UNICODE);
*/
