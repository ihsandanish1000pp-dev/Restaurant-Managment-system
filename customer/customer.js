// alert("Cutomer page ")
let customer = JSON.parse(localStorage.getItem("customer")) || [];

let customerForm = document.getElementById("customerForm");

// let totalCustomers = document.getElementById("totalCustomers");
let customerName = document.getElementById("customerName");
let customerPhone = document.getElementById("customerPhone");
let customerEmail = document.getElementById("customerEmail");
let customerAddress = document.getElementById("customerAddress");



   totalCustomers.innerText = customer.length;
   console.log(customer.length)



customerForm.addEventListener("submit", function (event) {
  event.preventDefault();
  let customerName = document.getElementById("customerName").value;
  let customerPhone = document.getElementById("customerPhone").value;
  let customerEmail = document.getElementById("customerEmail").value;
  let customerAddress = document.getElementById("customerAddress").value;

  let NewCustomer = {
    totalCustomers: totalCustomers,
    customerPhone: customerPhone,
    customerEmail: customerEmail,
    customerAddress: customerAddress,
    customerName : customerName
  };

  customer.push(NewCustomer);
  console.log(NewCustomer);

  localStorage.setItem("customer", JSON.stringify(customer));
  customerForm.reset()
});


 let customersBody = document.getElementById('customersBody');

  customersBody.innerHTML = '';

   customer.forEach(function( item , index){
     
         customersBody.innerHTML += `
         
             <tr>
                  <td> ${index + 1} </td>
                  <td> ${item.customerName} </td>
                  <td> ${item.customerPhone} </td>
                  <td> ${item.customerEmail} </td>
                  <td> ${item.customerAddress} </td>
             </tr>
         `;
   })