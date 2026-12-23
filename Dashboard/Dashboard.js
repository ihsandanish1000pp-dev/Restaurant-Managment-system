// alert("Dashboard");
let orders = JSON.parse(localStorage.getItem("orders")) || [];

let totalOrders = document.getElementById("totalOrders");
let totalRevenue = document.getElementById("totalRevenue");
let pendingOrders = document.getElementById("pendingOrders");
let completedOrders = document.getElementById("completedOrders");
let recentOrdersBody = document.getElementById("recentOrdersBody");

totalOrders.innerText = orders.length;
console.log(totalOrders);

let revenue = orders.reduce(function (total, item) {
  return total + item.totalPrice;
}, 0);

totalRevenue.innerText = revenue;
console.log(revenue);

let pending = orders.filter(function (item) {
  return item.orderStatus === "Pending";
});

pendingOrders.innerText = pending.length;
console.log(pending);



let completed = orders.filter(function (item) {
  return item.orderStatus === "Completed";
});

completedOrders.innerText = completed.length;

console.log(completed);