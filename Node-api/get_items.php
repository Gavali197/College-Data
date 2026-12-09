<?php
$conn = mysqli_connect(
    "localhost",
    "root",
    "root",
    "practice_db"
);

$sql = "SELECT * FROM categories";

$result = mysqli_query($conn, $sql);

$data = [];

while ($row = mysqli_fetch_assoc($result)) {
    $data[] = $row;
}

header("Content-Type: application/json");

echo json_encode($data);
?>