<?php
error_reporting(E_ALL);
ini_set('display_errors', '1');

// ---------- 1. INFORMACIÓN DE PHP ----------
echo "=== PHP ===\n";
echo "Versión PHP: " . phpversion() . "\n";
echo "¿password_verify existe?: " . (function_exists('password_verify') ? 'SÍ' : 'NO') . "\n";
echo "¿password_hash existe?:   " . (function_exists('password_hash')   ? 'SÍ' : 'NO') . "\n";
echo "¿mysqli existe?:          " . (extension_loaded('mysqli')          ? 'SÍ' : 'NO') . "\n";
echo "¿mysqlnd cargado?:        " . (extension_loaded('mysqlnd')         ? 'SÍ' : 'NO') . "\n";
echo "sql_mode del servidor:    (se ve abajo al consultar)\n";
echo "Codificación archivo:     " . mb_internal_encoding() . "\n";
echo "\n";

// ---------- 2. CONEXIÓN A LA BD ----------
echo "=== CONEXIÓN A BD ===\n";
include "bdgeneral.php";

if (!isset($mysqli) || $mysqli->connect_errno) {
    echo "❌ \$mysqli NO existe o la conexión falló.\n";
    echo "   Revisa la ruta del include: ahora es \"bdgeneral.php\".\n";
    echo "   Si este archivo está en servidor/api/, debe ser \"../bdgeneral.php\".\n";
    exit;
}

echo "✅ Conexión OK\n";
echo "Versión MySQL: " . $mysqli->server_info . "\n";
echo "Charset conexión: " . $mysqli->character_set_name() . "\n";
echo "\n";

// ---------- 3. ESTRUCTURA DE LA TABLA ----------
echo "=== COLUMNAS DE LA TABLA 'usuarios' ===\n";
$res = $mysqli->query("SHOW COLUMNS FROM usuarios");
if (!$res) {
    echo "❌ No se pudo leer la tabla 'usuarios': " . $mysqli->error . "\n";
    exit;
}
$columnas = [];
while ($fila = $res->fetch_assoc()) {
    $columnas[] = $fila['Field'];
    echo "  - '" . $fila['Field'] . "'  (" . $fila['Type'] . ")\n";
}
echo "\n";

// ---------- 4. ¿EXISTE nombre_de_usuario? ----------
echo "=== COMPROBACIÓN DE COLUMNAS ESPERADAS ===\n";
$esperadas = ['id', 'nombre_de_usuario', 'contraseña', 'contrasena', 'mail', 'email'];
foreach ($esperadas as $col) {
    $existe = in_array($col, $columnas, true);
    echo ($existe ? "✅" : "❌") . " '$col' " . ($existe ? "existe" : "NO existe") . "\n";
}
echo "\n";

// ---------- 5. PRUEBA DE PREPARE ----------
echo "=== PRUEBA DEL PREPARE DE iniciosesion.php ===\n";
$sql = "SELECT nombre_de_usuario, id, `contraseña` FROM usuarios WHERE nombre_de_usuario = ?";
echo "SQL: $sql\n";

$stmt = $mysqli->prepare($sql);
if (!$stmt) {
    echo "❌ PREPARE falló: " . $mysqli->error . "\n";
    echo "   Esto es lo que provoca el 500 (bind_param on bool).\n";
} else {
    echo "✅ PREPARE OK\n";
    $nombre_prueba = 'prueba3';
    $stmt->bind_param("s", $nombre_prueba);
    $stmt->execute();
    $res2 = $stmt->get_result();
    $fila = $res2 ? $res2->fetch_assoc() : null;

    if (!$fila) {
        echo "⚠️  No existe ningún usuario con nombre_de_usuario = 'prueba3'\n";
        echo "   Prueba con uno que sí exista.\n";
    } else {
        echo "✅ Usuario 'prueba3' encontrado\n";
        echo "   Claves devueltas: " . implode(', ', array_keys($fila)) . "\n";
        echo "   Valor de 'contraseña': " . substr($fila['contraseña'] ?? '(no existe la clave)', 0, 30) . "...\n";

        // ¿parece un hash válido?
        $hash = $fila['contraseña'] ?? '';
        if (strpos($hash, '$2y$') === 0 || strpos($hash, '$argon') === 0) {
            echo "   ✅ El hash parece válido (bcrypt/argon)\n";
        } else {
            echo "   ❌ El valor NO parece un hash. password_verify() devolverá false SIEMPRE.\n";
            echo "      Debes guardar hashes con password_hash().\n";
        }
    }
    $stmt->close();
}
echo "\n";

// ---------- 6. PRUEBA REAL DE password_verify ----------
echo "=== PRUEBA DE password_verify ===\n";
if (!function_exists('password_verify')) {
    echo "❌ password_verify NO existe en tu PHP (versión < 5.5).\n";
    echo "   ESTA es la causa del 500 en iniciosesion.php.\n";
} else {
    // Prueba con un hash generado aquí mismo, para saber si la función funciona
    $hash_test = password_hash("1234", PASSWORD_DEFAULT);
    $ok = password_verify("1234", $hash_test);
    echo "Prueba interna password_verify('1234', hash generado) → " . ($ok ? "TRUE ✅" : "FALSE ❌") . "\n";
    echo "Hash generado de ejemplo: $hash_test\n";

    // Prueba con el usuario real si lo encontramos
    if ($stmt = $mysqli->prepare("SELECT nombre_de_usuario, `contraseña` FROM usuarios WHERE nombre_de_usuario = ?")) {
        $n = 'prueba3';
        $stmt->bind_param("s", $n);
        $stmt->execute();
        $stmt->store_result();
        if ($stmt->num_rows > 0) {
            $stmt->bind_result($nu, $hash_real);
            $stmt->fetch();
            echo "\nUsuario 'prueba3' encontrado.\n";
            echo "Hash en BD: " . substr($hash_real, 0, 30) . "...\n";
            if (strpos($hash_real, '$2y$') === 0 || strpos($hash_real, '$argon') === 0) {
                echo "→ Prueba password_verify('1234', hash_bd): ";
                echo password_verify('1234', $hash_real) ? "TRUE ✅\n" : "FALSE (la contraseña '1234' no coincide con el hash)\n";
            } else {
                echo "❌ El valor de la columna NO es un hash. password_verify siempre dará false.\n";
            }
        } else {
            echo "⚠️  El usuario 'prueba3' no existe en la tabla.\n";
        }
        $stmt->close();
    }
}
echo "\n";

// ---------- 7. PRUEBA DE $_POST ----------
echo "=== SIMULACIÓN DE POST ===\n";
echo "Para probar el flujo real, abre en el navegador:\n";
echo "  " . (isset($_SERVER['HTTP_HOST']) ? 'http://' . $_SERVER['HTTP_HOST'] . $_SERVER['REQUEST_URI'] : 'diagnostico.php') . "?nombre=prueba3&contrasena=1234\n";
echo "O haz un POST real desde tu formulario.\n\n";

if (isset($_GET['nombre']) && isset($_GET['contrasena'])) {
    echo "Simulando POST con nombre='" . htmlspecialchars($_GET['nombre']) . "', contrasena='" . htmlspecialchars($_GET['contrasena']) . "'\n";

    $name = $_GET['nombre'];
    $contrasena = $_GET['contrasena'];

    $stmt = $mysqli->prepare("SELECT nombre_de_usuario, id, `contraseña` FROM usuarios WHERE nombre_de_usuario = ?");
    if (!$stmt) {
        echo "❌ PREPARE falló: " . $mysqli->error . "\n";
    } else {
        $stmt->bind_param("s", $name);
        $stmt->execute();
        $res = $stmt->get_result();
        $cred = $res ? $res->fetch_assoc() : null;

        if ($cred === null) {
            echo "❌ Usuario no encontrado (fetch_assoc devolvió null).\n";
        } else {
            echo "✅ Usuario encontrado. Claves: " . implode(', ', array_keys($cred)) . "\n";
            if (!isset($cred['contraseña'])) {
                echo "❌ La clave 'contraseña' NO está en el array → password_verify devolvería false.\n";
            } else {
                $r = password_verify($contrasena, $cred['contraseña']);
                echo "password_verify('" . htmlspecialchars($contrasena) . "', hash_bd) → " . ($r ? "TRUE ✅ Login OK" : "FALSE ❌ Contraseña incorrecta o hash no válido") . "\n";
            }
        }
        $stmt->close();
    }
}

$mysqli->close();