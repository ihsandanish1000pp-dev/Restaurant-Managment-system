// alert("Hello reports page");

// let reports = JSON.parse(localStorage.getItem("reports")) || [];

let orders = JSON.parse(localStorage.getItem("orders")) || [];
let customers = JSON.parse(localStorage.getItem("customer")) || [];
let foodItems = JSON.parse(localStorage.getItem("Fooditem")) || [];

let totalOrders = document.getElementById("totalOrders");
let totalRevenue = document.getElementById("totalRevenue");
let totalCustomers = document.getElementById("totalCustomers");
let totalFoodItems = document.getElementById("totalFoodItems");
let pendingOrders = document.getElementById("pendingOrders");
let completedOrders = document.getElementById("completedOrders");

totalOrders.innerText = orders.length;
console.log(totalOrders);

totalCustomers.innerText = customers.length;
console.log(customers.length);

totalFoodItems.innerText = foodItems.length;
console.log(foodItems.length);

let revenue = orders.reduce(function (total, item) {
  return total + Number(item.totalPrice);
}, 0);

totalRevenue.innerText = revenue;

console.log(revenue);

let Pending = orders.filter(function (item) {
  return item.orderStatus === "Pending";
});
pendingOrders.innerText = Pending.length;
console.log(Pending);

let Completed = orders.filter(function (item) {
  return item.orderStatus === "Completed";
});

completedOrders.innerText = Completed.length;
console.log(Completed);

// localStorage.setItem("reports", JSON.stringify(reports));

let reportsBody = document.getElementById("reportsBody");

reportsBody.innerHTML = "";

orders.forEach(function (item, index) {
  reportsBody.innerHTML += `
    <tr>
      <td>${index + 1}</td>
      <td>${item.customerName}</td>
      <td>${item.foodItem}</td>
      <td>${item.quantity}</td>
      <td>${item.totalPrice}</td>
      <td>${item.orderStatus}</td>
    </tr>
  `;
});
