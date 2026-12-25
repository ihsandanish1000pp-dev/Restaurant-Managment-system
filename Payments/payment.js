// alert('Payment page ')

let payment = JSON.parse(localStorage.getItem("payment")) || [];

let paymentForm = document.getElementById("paymentForm");

let customerName = document.getElementById("customerName");

let orderId = document.getElementById("orderId");

let paymentAmount = document.getElementById("paymentAmount");

let paymentMethod = document.getElementById("paymentMethod");

let paymentStatus = document.getElementById("paymentStatus");

let paymentsBody = document.getElementById("paymentsBody");

paymentForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let customerName = document.getElementById("customerName").value;
  let paymentAmount = document.getElementById("paymentAmount").value;
  let paymentMethod = document.getElementById("paymentMethod").value;
  let paymentStatus = document.getElementById("paymentStatus").value;
  let orderId = document.getElementById("orderId").value;

  let NewPayment = {
    customerName: customerName,
    paymentAmount: paymentAmount,
    paymentMethod: paymentMethod,
    paymentStatus: paymentStatus,
    orderId: orderId,
  };

  payment.push(NewPayment);

  console.log(NewPayment);
  paymentForm.reset();

  localStorage.setItem("payment", JSON.stringify(payment));

  alert("Payment SuccessFull Added");
});

paymentsBody.innerHTML = "";

payment.forEach(function (item, index) {
  paymentsBody.innerHTML += `
     
       <tr>
             <td> ${index + 1} </td>
             <td> ${item.customerName}</td>
             <td> ${item.paymentAmount}</td>
             <td> ${item.paymentMethod}</td>
             <td> ${item.paymentStatus}</td>
             <td> ${item.orderId}</td>
       </tr>
    `;
});



let totalPayments = document.getElementById('totalPayments');

totalPayments.innerText = payment.length;
