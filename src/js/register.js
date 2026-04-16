const form = document.getElementById("register-form");
const message = document.getElementById("message");

form.addEventListener("submit", registerUser);

function registerUser(event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const userExists = users.some(user => user.email === email);

    if (userExists) {
        message.textContent = "This email is already registered.";
        return;
    }

    const newUser = {
        id: Date.now(),
        username,
        email,
        password,
        createdAt: new Date().toISOString()
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    message.textContent = "Account created successfully!";

    setTimeout(() => {
        window.location.href = "./login.html";
    }, 1000);
}