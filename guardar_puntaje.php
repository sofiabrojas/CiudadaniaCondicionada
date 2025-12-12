<?php
// === GUARDAR_PUNTAJE.PHP (VERSIÓN FINAL) ===

// 1. Cabeceras
header('Content-Type: application/json');

// 2. Configuración de la base de datos
$servername = "localhost";
$username = "root";
$password = ""; 
$dbname = "juedodb";

// 3. Conexión a la base de datos
// ❗ CRUCIAL: Añadir el @ para suprimir el Warning HTML que rompe el JSON.
$conn = @new mysqli($servername, $username, $password, $dbname);

// Verificar conexión
if ($conn->connect_error) {
    echo json_encode(["error" => "Error en la conexión a MySQL: " . $conn->connect_error]);
    exit;
}

// 4. Recibir datos del POST de forma más segura/compatible
// ... (restante del código para recibir $nombre y $puntos sin cambios) ...
$nombre = isset($_POST['nombre']) ? trim($_POST['nombre']) : '';
$puntos = isset($_POST['puntos']) ? intval($_POST['puntos']) : 0; 

// 5. Validar e Insertar
if (strlen($nombre) > 0) {
    // ... (restante del código de inserción SQL sin cambios) ...
    $x = 0; 
    $y = 0;

    $sql = "INSERT INTO jugadores (nombre, puntos, x, y) VALUES (?, ?, ?, ?)";
    $stmt = $conn->prepare($sql);
    
    $stmt->bind_param("siii", $nombre, $puntos, $x, $y);

    if ($stmt->execute()) {
        echo json_encode(["success" => "Jugador guardado correctamente. Nombre: " . htmlspecialchars($nombre) . ", Puntos: " . $puntos]);
    } else {
        echo json_encode(["error" => "Error al ejecutar la consulta SQL: " . $stmt->error]);
    }

    $stmt->close();
} else {
    echo json_encode(["error" => "Datos de nombre o puntos vacíos/inválidos recibidos."]);
}

$conn->close();
?>