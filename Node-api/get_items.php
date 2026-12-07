<?php
// header("")
$host = "localhost";
$db = "phpDb";
$user = "root";
$pass = "";

$dsn = "mysql:host=$host;dbname=$db";
$option=[
    PDO::ATTR_ERRMODE   =>  PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
];

try{
    $pdo = new PDO($dsn, $user, $pass, $option);
    $category = $_GET['category'] ?? '';

    if($category != '' && $category !== 'ALL'){
        $stmt = $pdo->prepare('')
    }
}

?>