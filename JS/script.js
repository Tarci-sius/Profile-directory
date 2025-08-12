//Populating User Information on the cards

const userFullName = document.querySelectorAll(".fullName");
const userEmail = document.querySelectorAll(".email");
const userCompany = document.querySelectorAll(".company");
const userPhone = document.querySelectorAll(".phone");

const USERURL = "https://jsonplaceholder.typicode.com/users";

// console.log(USERURL);
async function userData() {
  try {
    const response = await fetch(USERURL);
    const data = await response.json();

    for (let i = 0; i <= data.length - 1; i++) {
      userFullName[i].textContent = `Full Name: ${data[i].name}`;
      userEmail[i].textContent = `Email: ${data[i].email}`;
      userCompany[i].textContent = `Company: ${data[i].company.name}`;
      userPhone[i].textContent = `Phone: ${data[i].phone}`;
    }
  } catch (error) {
    console.error(error);
  }
}
userData();
// const moreProfile = document.querySelector(".others");
// moreProfile.addEventListener("click", function () {
//   userData();
// });

//Extra Details of the individual cards

const userWebsite = document.querySelectorAll(".website");
const userUsername = document.querySelectorAll(".username");
const userAddress = document.querySelectorAll(".address");

async function extraDetails() {
  try {
    const response = await fetch(USERURL);
    const data = await response.json();

    for (let i = 0; i <= data.length - 1; i++) {
      userWebsite[i].textContent = `Website: ${data[i].website}`;
      userUsername[i].textContent = `Username: ${data[i].username}`;
      userAddress[i].textContent = `Address: ${data[i].address.street}`;
    }
  } catch (error) {
    console.error(error);
  }
}
// extraDetails();
const fullDetails = document.querySelector(".extraInfo");

fullDetails.addEventListner("click", function () {
  extraDetails();
});

// const userExtraInfo = document.querySelectorAll(".extraDetails");

// async function userCompleteData() {
//   try {
//     const response = await fetch(USERURL);
//     const data = await response.json();
//     for (let i = 0; i <= data.length - 1; i++) {
//       userExtraInfo[i].textContent = `${data[i].address.street}`;
//     }
//   } catch (error) {
//     console.error(error);
//   }
// }
// userExtraInfo.addEventListener("click", function () {
//   userCompleteData();
// });
