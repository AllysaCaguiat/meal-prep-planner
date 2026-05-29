<?php
include "db.php";

$data = json_decode(file_get_contents("php://input"), true);
$id = $data["id"];

$sql = "DELETE FROM meals WHERE id=$id";

if ($conn->query($sql)) {
    echo json_encode(["success" => true, "message" => "Meal deleted successfully"]);
} else {
    echo json_encode(["success" => false, "message" => "Failed to delete meal"]);
}
?>