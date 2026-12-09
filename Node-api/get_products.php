<?php 
$conn = mysqli_connect("localhost", "root", "root", "practice_db");
$id = $_GET['id'];
$sql="SELECT * FROM products WHERE category_id=$id";
$result = mysqli_query($conn, $sql);
$data = [];
while ($row = mysqli_fetch_assoc($result)) {
    $data[] = $row;
}
header("Content-Application: application/json");
echo json_encode($data);
?>

<!-- // -->