<?php


include "bdgeneral.php";

//El código que voy a poner a continuación es orientativo
/*
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
$mysqli = new mysqli('localhost', 'my_user', 'my_password', 'my_db');
$mysqli->set_charset('utf8mb4');


$id = filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT); esta forma de filtrarlo es un uso de buenas prácticas, se puede
hacer de forma manual sin ningún problema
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





