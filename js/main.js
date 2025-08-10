//  كلمة السر
document.getElementById("togglePassword").addEventListener("click", function () {
    let passwordInput = document.getElementById("password");
    let icon = this;

    if (passwordInput.type === "password") {
        passwordInput.type = "text"; // إظهار الباسورد
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye"); // أيقونة عين مفتوحة
    } else {
        passwordInput.type = "password";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash"); 
    }
});
document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault(); 
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    console.log("Username:", username);
    console.log("Password:", password);
    var modal = bootstrap.Modal.getInstance(document.getElementById("loginModal"));
    modal.hide();
});

 function showInfo(button) {
    const text = button.nextElementSibling;
    text.classList.toggle("d-none");
  }
