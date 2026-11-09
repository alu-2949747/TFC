
<?php
session_start();
header('Content-Type: application/json; charset=utf-8');

$logueado = !empty($_SESSION['usuarioid']);

if ($logueado) {
    $respuesta = [
        'verificador' => true,
        'nombre'      => $_SESSION['usuarionombre'] ?? null,
        'foto'        => $_SESSION['usuariofoto']   ?? null
    ];
} else {
    $respuesta = [
        'verificador' => false,
        'nombre'      => null,
        'foto'        => null
    ];
}

echo json_encode($respuesta);


/*session_start();

$verificador=false;
$nombreusu="";
$fotousu="";

if(empty($_SESSION["usuarioid"])){
    $verificador=false;
    $nombreusu=null;
    $fotousu=null;
}else{
    $verificador=true;
    $nombreusu=$_SESSION["usuarionombre"];
    $fotousu=$_SESSION["usuariofoto"];
}


$lacosa=["verificador" => $verificador, "nombre" => $nombreusu, "foto" => $fotousu];

*/