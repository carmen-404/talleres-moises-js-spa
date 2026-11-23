<?php
require_once('config.php');
$conexion = obtenerConexion();

// Recoger datos de entrada
$id = $_POST['id'];

// SQL
$sql = "DELETE FROM CLIENTE WHERE id = $id;";

$resultado = mysqli_query($conexion, $sql);

// responder(datos, ok, mensaje, conexion)
responder(null, true, "Datos eliminados", $conexion);