// alert("categories")
let categories = JSON.parse(localStorage.getItem("categories")) || [];
let totalCategories = document.getElementById("totalCategories");
let categoryDescription = document.getElementById("categoryDescription");
let categoryForm = document.getElementById("categoryForm");
let categoryName = document.getElementById("categoryName");

 


categoryForm.addEventListener("submit", function (event) {
  event.preventDefault();
  let categoryName = document.getElementById("categoryName").value;
  let categoryDescription = document.getElementById("categoryDescription").value;

  let Newcatgery = {
        categoryName: categoryName,
    categoryDescription: categoryDescription,
  };

  categories.push(Newcatgery);

  console.log(Newcatgery);

  localStorage.setItem("categories", JSON.stringify(categories));

  alert("categories successfull Added");
});

totalCategories.innerText = categories.length;
console.log(categories.length);


let categoriesBody = document.getElementById('categoriesBody');
categoriesBody.innerHTML = ''
categories.forEach(function(item,index){
    categoriesBody.innerHTML += `
     
         <tr>
               <td> ${index+1} </td>
               <td> ${item.categoryName} </td>
               <td> ${item.categoryDescription} </td>
         </tr>
    `
})