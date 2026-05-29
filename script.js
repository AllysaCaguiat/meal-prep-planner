const apiURL = "http://localhost/meal-prep-planner/api/";

document.addEventListener("DOMContentLoaded", loadMeals);

document.getElementById("mealForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const id = document.getElementById("mealId").value;

    const meal = {
        id: id,
        meal_day: document.getElementById("meal_day").value,
        meal_time: document.getElementById("meal_time").value,
        meal_name: document.getElementById("meal_name").value,
        ingredients: document.getElementById("ingredients").value,
        calories: document.getElementById("calories").value
    };

    const endpoint = id ? "update.php" : "create.php";

    fetch(apiURL + endpoint, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(meal)
    })
    .then(res => res.json())
    .then(data => {
        alert(data.message);
        document.getElementById("mealForm").reset();
        document.getElementById("mealId").value = "";
        loadMeals();
    });
});

function loadMeals() {
    fetch(apiURL + "read.php")
    .then(res => res.json())
    .then(data => {
        const table = document.getElementById("mealTable");
        table.innerHTML = "";

        data.forEach(meal => {
            table.innerHTML += `
                <tr>
                    <td>${meal.meal_day}</td>
                    <td>${meal.meal_time}</td>
                    <td>${meal.meal_name}</td>
                    <td>${meal.ingredients}</td>
                    <td>${meal.calories}</td>
                    <td>
                        <button class="edit" onclick='editMeal(${JSON.stringify(meal)})'>Edit</button>
                        <button class="delete" onclick="deleteMeal(${meal.id})">Delete</button>
                    </td>
                </tr>
            `;
        });
    });
}

function editMeal(meal) {
    document.getElementById("mealId").value = meal.id;
    document.getElementById("meal_day").value = meal.meal_day;
    document.getElementById("meal_time").value = meal.meal_time;
    document.getElementById("meal_name").value = meal.meal_name;
    document.getElementById("ingredients").value = meal.ingredients;
    document.getElementById("calories").value = meal.calories;
}

function deleteMeal(id) {
    if (confirm("Are you sure you want to delete this meal?")) {
        fetch(apiURL + "delete.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ id: id })
        })
        .then(res => res.json())
        .then(data => {
            alert(data.message);
            loadMeals();
        });
    }
}