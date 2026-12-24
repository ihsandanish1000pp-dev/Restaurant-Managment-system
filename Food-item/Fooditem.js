// alert('Food Item')
let Fooditem = JSON.parse(localStorage.getItem("Fooditem")) || [];
let totalFoodItems = document.getElementById("totalFoodItems");
let availableFoodItems = document.getElementById("availableFoodItems");
let unavailableFoodItems = document.getElementById("unavailableFoodItems");
let foodItemsBody = document.getElementById("foodItemsBody");

foodItemsBody.innerHTML = "";

Fooditem.forEach(function (item, index) {
  foodItemsBody.innerHTML += `
        
          <tr>
                <td> ${index + 1} </td>
                <td> ${item.foodName}</td>
                <td> ${item.foodCategory}</td>
                <td> ${item.foodPrice} </td>
                <td> ${item.foodAvailability}</td>
          </tr>
       `;

  console.log(Fooditem);
});

totalFoodItems.innerText = Fooditem.length;
console.log(Fooditem);

let availble = Fooditem.filter(function (item) {
  return item.foodAvailability === "Available";
});

availableFoodItems.innerText = availble.length;

let Unavailble = Fooditem.filter(function (item) {
  return item.foodAvailability === "Unavailable";
});

unavailableFoodItems.innerText = Unavailble.length;
