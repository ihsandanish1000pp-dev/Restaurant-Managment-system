// alert("Add Food page");

let Fooditem = JSON.parse(localStorage.getItem("Fooditem")) || [];
let foodForm = document.getElementById("foodForm");
let foodName = document.getElementById("foodName");
let foodCategory = document.getElementById("foodCategory");
let foodPrice = document.getElementById("foodPrice");
let foodAvailability = document.getElementById("foodAvailability");

foodForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let foodName = document.getElementById("foodName").value;
  let foodCategory = document.getElementById("foodCategory").value;
  let foodPrice = document.getElementById("foodPrice").value;
  let foodAvailability = document.getElementById("foodAvailability").value;

  let NewFood = {
    foodName: foodName,
    foodCategory: foodCategory,
    foodPrice: foodPrice,
    foodAvailability: foodAvailability,
  };

  Fooditem.push(NewFood);

  console.log(NewFood);

  localStorage.setItem("Fooditem", JSON.stringify(Fooditem));

  foodForm.reset();
});
