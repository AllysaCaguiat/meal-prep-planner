<?php
include "db.php";

$sql = "SELECT * FROM meals ORDER BY id DESC";
$result = $conn->query($sql);

$meals = [];

while ($row = $result->fetch_assoc()) {
    $meals[] = $row;
}

echo json_encode($meals);
?>