<?php
include "db.php";

$data = json_decode(file_get_contents("php://input"), true);

$id = $data["id"];
$meal_day = $data["meal_day"];
$meal_time = $data["meal_time"];
$meal_name = $data["meal_name"];
$ingredients = $data["ingredients"];
$calories = $data["calories"];

$sql = "UPDATE meals SET 
        meal_day='$meal_day',
        meal_time='$meal_time',
        meal_name='$meal_name',
        ingredients='$ingredients',
        calories='$calories'
        WHERE id=$id";

if ($conn->query($sql)) {
    echo json_encode(["success" => true, "message" => "Meal updated successfully"]);
} else {
    echo json_encode(["success" => false, "message" => "Failed to update meal"]);
}
?>