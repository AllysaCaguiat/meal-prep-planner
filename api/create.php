<?php
include "db.php";

$data = json_decode(file_get_contents("php://input"), true);

$meal_day = $data["meal_day"];
$meal_time = $data["meal_time"];
$meal_name = $data["meal_name"];
$ingredients = $data["ingredients"];
$calories = $data["calories"];

$sql = "INSERT INTO meals (meal_day, meal_time, meal_name, ingredients, calories)
        VALUES ('$meal_day', '$meal_time', '$meal_name', '$ingredients', '$calories')";

if ($conn->query($sql)) {
    echo json_encode(["success" => true, "message" => "Meal added successfully"]);
} else {
    echo json_encode(["success" => false, "message" => "Failed to add meal"]);
}
?>