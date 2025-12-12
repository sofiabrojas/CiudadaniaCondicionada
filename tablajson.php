<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *'); // Opcional: Permite acceso desde cualquier dominio

// Configuración de la base de datos
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "juedodb";

// Conexión a la base de datos
// ❗ CRUCIAL: Añadir el @ para suprimir el Warning HTML que contamina el JSON.
$conn = @new mysqli($servername, $username, $password, $dbname);

// Verificar conexión
if ($conn->connect_error) {
    echo json_encode(["error" => "Error en la conexión: " . $conn->connect_error]);
    exit;
}

// Consultar los puntajes ordenados de mayor a menor (Top 10)
$sql = "SELECT id, nombre, puntos FROM jugadores ORDER BY puntos DESC LIMIT 10";
$result = $conn->query($sql);

$jugadores = [];
if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $jugadores[] = $row;
    }
}

// Devolver JSON
echo json_encode($jugadores);

$conn->close();
?>