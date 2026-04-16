const form = document.getElementById("login-form");
const message = document.getElementById("message");

form.addEventListener("submit", loginUser);

function loginUser(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find(user =>
        user.email === email && user.password === password
    );

    if (foundUser) {
        localStorage.setItem("currentUser", JSON.stringify(foundUser));
        message.textContent = "Login successful!";
        
        setTimeout(() => {
            window.location.href = "/index.html";
        }, 1000);

    } else {
        message.textContent = "Incorrect email or password.";
    }
}