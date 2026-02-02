<?php
require_once 'config.php';

$data = json_decode(file_get_contents("php://input"));
$action = $_GET['action'] ?? '';

if ($action === 'register') {
    if (!isset($data->username) || !isset($data->password) || !isset($data->email)) {
        http_response_code(400);
        exit;
    }
    $stmt = $pdo->prepare("INSERT INTO users (username, email, password) VALUES (?, ?, ?)");
    if ($stmt->execute([$data->username, $data->email, password_hash($data->password, PASSWORD_BCRYPT)])) {
        echo json_encode(["message" => "User registered"]);
    } else {
        http_response_code(400);
    }
} elseif ($action === 'login') {
    $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
    $stmt->execute([$data->email]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user && password_verify($data->password, $user['password'])) {
        echo json_encode([
            "token" => generateJWT($user['id'], $user['username']),
            "user" => ["id" => $user['id'], "username" => $user['username'], "currency" => $user['currency']]
        ]);
    } else {
        http_response_code(401);
        echo json_encode(["message" => "Invalid credentials"]);
    }
}
?>