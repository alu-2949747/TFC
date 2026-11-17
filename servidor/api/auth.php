
<?php
session_start();
header('Content-Type: application/json; charset=utf-8');

if (empty($_SESSION['usuarioid'])) {
    $respuesta = [
        'verificador' => false,
        'nombre'      => null,
        'foto'        => null
    ];
} else {
    $respuesta = [
        'verificador' => true,
        'nombre'      => $_SESSION['usuarionombre'] ?? null,
        'foto'        => $_SESSION['usuariofoto']   ?? null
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