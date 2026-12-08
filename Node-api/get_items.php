<?php
$conn = mysqli_connect(
    "localhost",
    "root",
    "",
    "practice_db"
);

$sql = "SELECT * FROM dropbox";

$result = mysqli_query($conn, $sql);

$data = [];

while ($row = mysqli_fetch_assoc($result)) {
    $data[] = $row;
}

header("Content-Type: application/json");

echo json_encode($data);
?>