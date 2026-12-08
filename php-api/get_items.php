<?php
header('Content-Type: application/json; charset=utf-8');

$host = '127.0.0.1';
$db   = 'practice_db';
$user = 'root';
$pass = '';
$charset = 'utf8mb4';   

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
    $category = $_GET['category'] ?? '';

    if ($category !== '' && $category !== 'ALL') {
        $stmt = $pdo->prepare('SELECT id, title, dropbox_path, category, created_at FROM dropbox_items WHERE category = ? ORDER BY id DESC');
        $stmt->execute([$category]);
    } else {
        $stmt = $pdo->query('SELECT id, title, dropbox_path, category, created_at FROM dropbox_items ORDER BY id DESC');
    }

    $rows = $stmt->fetchAll();
    echo json_encode([
        'status' => 'success',
        'count'  => count($rows),
        'data'   => $rows
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'status'  => 'error',
        'message' => 'Database query failed'
    ]);
}