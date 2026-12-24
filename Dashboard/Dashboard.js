// alert("Dashboard");
let orders = JSON.parse(localStorage.getItem("orders")) || [];

let totalOrders = document.getElementById("totalOrders");
let totalRevenue = document.getElementById("totalRevenue");
let pendingOrders = document.getElementById("pendingOrders");
let completedOrders = document.getElementById("completedOrders");
let recentOrdersBody = document.getElementById("recentOrdersBody");
let ordersTableBody = document.getElementById("ordersTableBody");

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

function orderDisplay() {
  recentOrdersBody.innerHTML = "";

  let recentOrders = orders.slice(-5).reverse();

  recentOrders.forEach(function (item, index) {
    let statusClass = "";

    if (item.orderStatus === "Completed") {
      statusClass = "completed";
    } else if (item.orderStatus === "Pending") {
      statusClass = "pending";
    } else {
      statusClass = "progress";
    }

    recentOrdersBody.innerHTML += `
           
     <tr>
         <td>${index + 1}</td>
        <td>${item.customerName}</td>
        <td>${item.foodItem}</td>
        <td>${item.quantity}</td>
        <td>${item.totalPrice}</td>
        <td>
     <span class="status-badge ${statusClass}">
        ${item.orderStatus}
     </span>
</td>
 </tr>
           
         `;
  });
}

orderDisplay();
