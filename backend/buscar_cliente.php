<?php
require_once('config.php');
$conexion = obtenerConexion();

// Recoger datos de entrada
$id = $_GET['id'];

// SQL
$sql = "SELECT * FROM CLIENTE WHERE id = $id;";

$resultado = mysqli_query($conexion, $sql);

// Pedir una fila
$fila = mysqli_fetch_assoc($resultado);

if ($fila) { // Devuelve datos
    // responder(datos, ok, mensaje, conexion)
    responder($fila, true, "Datos recuperados", $conexion);
} else { // No hay datos
    responder(null, false, "No existe el cliente", $conexion);
}