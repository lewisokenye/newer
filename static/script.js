function showLogin() {
    document.getElementById("login-form").classList.remove("hidden");
    document.getElementById("register-form").classList.add("hidden");
    document.getElementById("status").innerText = "";
}

function showRegister() {
    document.getElementById("register-form").classList.remove("hidden");
    document.getElementById("login-form").classList.add("hidden");
    document.getElementById("status").innerText = "";
}

    async function login() {
    const username = document.getElementById("login-username").value;
    const password = document.getElementById("login-password").value;

    const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    document.getElementById("status").innerText = data.message;

    if (data.success) {
        window.location.href = "/index"; // 👈 redirect after login
    }
}

async function register() {
    const fullname = document.getElementById("register-fullname").value;
    const username = document.getElementById("register-username").value;
    const password = document.getElementById("register-password").value;

    const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullname, username, password })
    });
    const data = await res.json();
    document.getElementById("status").innerText = data.message;

    if (data.success) {
        window.location.href = "/index"; // 👈 redirect after registration
    }
}

async function logout() {
    await fetch("/api/logout", { method: "POST" });
    window.location.href = "/"; // back to login/register page
}
