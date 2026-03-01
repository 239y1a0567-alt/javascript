document.addEventListener("DOMContentLoaded", function () {

  const loginSection = document.querySelector("#login\\/signup");
  const email = loginSection.querySelector("input[type='email']");
  const password = loginSection.querySelector("input[type='password']");
  const loginBtn = loginSection.querySelector("button");

  loginBtn.addEventListener("click", function () {
    if (email.value === "" || password.value === "") {
      alert("Please fill all fields");
      return;
    }
    if (email.value === "admin@gmail.com" && password.value === "12345") {
      alert("Login Successful ✅");
      localStorage.setItem("login", "true");
    } else {
      alert("Invalid Email or Password ❌");
    }
  });

});
