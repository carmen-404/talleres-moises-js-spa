<?php
require_once ('config.php');

$cliente = json_decode($_POST["cliente"]);

try {

    $conexion = obtenerConexion();

    $sql = "INSERT INTO CLIENTE (id, nombre_completo, telefono, email, id_cp) VALUES (null, '$cliente->nombre_completo', $cliente->telefono, '$cliente->email', $cliente->idCp)";

    $resultado = $conexion->query($sql);

    responder(null, true, "Cliente guardado en la base de datos", $conexion);

} catch (mysqli_sql_exception $e) {
    responder(null, false, "Error en la base de datos: " . $e->getMessage(), $conexion ?? null);

} catch (Exception $e) {

    responder(null, false, "Error general: " . $e->getMessage(), $conexion ?? null);
}