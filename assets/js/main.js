let icon = document.querySelectorAll(".icon-eye");
let showPass = document.querySelector("#showpass");
let passVal = document.querySelector("#password");
let emailVal = document.querySelector("#email");
let emailError = document.querySelector("#email-validate");
let passError = document.querySelector("#pass-validate");
let submitBtn = document.querySelector("#submit");

icon[1].classList.add("d-none");

showPass.addEventListener("click", () => {
  icon[0].classList.toggle("d-none");
  icon[1].classList.toggle("d-none");

  if (passVal.type == "password") {
    passVal.type = "text";
  } else {
    passVal.type = "password";
  }
});
const regex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;

emailVal.addEventListener("change", () => {
  if (!regex.test(emailVal.value)) {
    emailError.textContent = "فرمت ایمیل وارد شده اشتباه است";
    emailError.classList.remove("d-none");
  } else {
    emailError.classList.add("d-none");
  }
});
submitBtn.addEventListener("click", (event) => {
  if (emailVal.value == "") {
    emailError.textContent = "فیلد ایمیل نمیتواند خالی باشد";
    emailError.classList.remove("d-none");
    event.preventDefault();
  } else if (!regex.test(emailVal.value)) {
    emailError.textContent = "فرمت ایمیل وارد شده اشتباه است";
    emailError.classList.remove("d-none");
    event.preventDefault();
  }
  if (passVal.value == "") {
    passError.textContent = "فیلد رمز عبور نمیتواند خالی باشد";
    passError.classList.remove("d-none");
    event.preventDefault();
  } else {
    passError.classList.add("d-none");
  }
});
