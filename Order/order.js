alert("Order Page ");
let orders = JSON.parse(localStorage.getItem("orders")) || [];

let customerName = document.getElementById("customerName");
let foodItem = document.getElementById("foodItem");
let quantity = document.getElementById("quantity");
let totalPrice = document.getElementById("totalPrice");
let orderStatus = document.getElementById("orderStatus");
let orderForm = document.getElementById("orderForm");
let ordersTableBody = document.getElementById("ordersTableBody");

orderForm.addEventListener("submit", function (event) {
  console.log("Form Submit Working");
  event.preventDefault();
  let customerName = document.getElementById("customerName").value;
  let foodItem = document.getElementById("foodItem").value;
  let quantity = document.getElementById("quantity").value;
  let totalPrice = document.getElementById("totalPrice").value;
  let orderStatus = document.getElementById("orderStatus").value;
  let NewOrder = {
    customerName: customerName,
    foodItem: foodItem,
    quantity: Number(quantity),
    totalPrice: Number(totalPrice),
    orderStatus: orderStatus,
  };

  orders.push(NewOrder);
  localStorage.setItem("orders", JSON.stringify(orders));
  orderForm.reset();
  displayOrder();
  console.log(NewOrder);
  alert("Order SuccessFUll Added");
});

function displayOrder() {
  ordersTableBody.innerHTML = "";

  orders.forEach(function (item, index) {
    ordersTableBody.innerHTML += `
      
       <tr>
            <td>${index + 1}</td>
            <td> ${item.customerName} </td>
            <td> ${item.foodItem} </td>
            <td> ${item.quantity} </td>
            <td> ${item.totalPrice} </td>
            <td> ${item.orderStatus} </td>
       </tr>
      
    `;
  });
}
displayOrder();

