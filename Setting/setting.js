// alert('hello Setting page')
let settingFormm = JSON.parse(localStorage.getItem("settingFormm"));
let settingForm = document.getElementById("settingForm");
let restaurantName = document.getElementById("restaurantName");
let restaurantPhone = document.getElementById("restaurantPhone");
let restaurantAddress = document.getElementById("restaurantAddress");

settingForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let restaurantName = document.getElementById("restaurantName").value;
  let restaurantPhone = document.getElementById("restaurantPhone").value;
  let restaurantAddress = document.getElementById("restaurantAddress").value;

  let NewSetting = {
    restaurantName: restaurantName,
    restaurantPhone: restaurantPhone,
    restaurantAddress: restaurantAddress,
  };

  settingFormm.push(NewSetting);

  console.log(settingFormm);

  //   settingForm.reset();

  localStorage.setItem("settingFormm", JSON.stringify(settingFormm));
});
