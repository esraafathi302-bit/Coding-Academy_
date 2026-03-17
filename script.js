// =========================
// Filter Courses
// =========================
function filterCourses() {
    const filter = document.getElementById("filter").value;
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        if (filter === "all" || card.classList.contains(filter)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// =========================
// Helper: Show message
// =========================
function showMessage(msg, type="info") {
    let messageBox = document.getElementById("messageBox");
    if(!messageBox){
        messageBox = document.createElement("div");
        messageBox.id = "messageBox";
        messageBox.style.margin = "10px 0";
        messageBox.style.padding = "10px";
        messageBox.style.borderRadius = "10px";
        messageBox.style.fontWeight = "bold";
        messageBox.style.textAlign = "center";
        messageBox.style.minHeight = "20px";
        document.body.prepend(messageBox);
    }

    messageBox.innerText = msg;

    if(type === "error") messageBox.style.color = "#ff4c4c";
    else if(type === "success") messageBox.style.color = "#39ff14";
    else messageBox.style.color = "#fff";

    setTimeout(()=> messageBox.innerText = "", 4000);
}

// =========================
// Register
// =========================
async function register() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // Validation
    if(!email || !password){
        showMessage("Email and password are required!", "error");
        return;
    }

    if(!/^\S+@\S+\.\S+$/.test(email)){
        showMessage("Invalid email format!", "error");
        return;
    }

    if(password.length < 6){
        showMessage("Password must be at least 6 characters!", "error");
        return;
    }

    try {
        const res = await fetch("http://localhost:3000/register", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({email, password})
        });

        const text = await res.text();
        showMessage(text, "success");
    } catch(err) {
        showMessage("Registration failed. Server error.", "error");
        console.error(err);
    }
}

// =========================
// Login
// =========================
async function login(event) {
    event.preventDefault(); // prevent default form submit

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // Validation
    if(!email || !password){
        showMessage("Email and password are required!", "error");
        return;
    }

    if(!/^\S+@\S+\.\S+$/.test(email)){
        showMessage("Invalid email format!", "error");
        return;
    }

    try {
        const res = await fetch("http://localhost:3000/login", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({email, password})
        });

        const data = await res.json();

        if(data.message){
            localStorage.setItem("user", data.email);
            window.location.href = "dashboard.html";
        } else {
            showMessage("Login Failed", "error");
        }
    } catch(err) {
        showMessage("Server error during login.", "error");
        console.error(err);
    }
}

// =========================
// Load User (Dashboard)
// =========================
function loadUser() {
    const user = localStorage.getItem("user");
    if(user){
        const welcomeEl = document.getElementById("welcome");
        if(welcomeEl){
            welcomeEl.innerText = "Welcome " + user;
        }
    }
}

// =========================
// Event listeners
// =========================
document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    if(loginForm){
        loginForm.addEventListener("submit", login);
    }
});