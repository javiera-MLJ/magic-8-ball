export function getCurrentUser() {
    return JSON.parse(localStorage.getItem("currentUser"));
}

export function requireLogin() {
    const user = getCurrentUser();

    if (!user) {
        window.location.href = "/login/index.html";
    }
}

export function logoutUser() {
    localStorage.removeItem("currentUser");
    window.location.href = "/login/index.html";
}

export function loadUserPanel() {
    const panel = document.getElementById("user-panel");
    const user = getCurrentUser();

    if (!panel) return;

    if (user) {
        panel.innerHTML = `
            User: ${user.username}${user.theme ? ` | Theme: ${user.theme}` : ""}
            <a href="#" id="logout-link">Logout</a>
        `;

        document
            .getElementById("logout-link")
            .addEventListener("click", (e) => {
                e.preventDefault();
                logoutUser();
            });

    } else {
        panel.innerHTML = `
            <a href="/login/index.html">Login</a>
        `;
    }
}