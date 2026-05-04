// Check if user logged in
let loggedUser = JSON.parse(localStorage.getItem("loggedUser"));

if (!loggedUser) {
    alert("Please login first!");
    window.location.href = "../index.html";
} else {
    document.getElementById("userName").innerText = "Welcome, " + loggedUser.name;
    document.getElementById("userEmail").innerText = "Email: " + loggedUser.email;
    document.getElementById("userRole").innerText = "Role: " + (loggedUser.role || 'User');
}

document.getElementById("logoutBtn").addEventListener("click", function () {
    localStorage.removeItem("loggedUser");
    localStorage.removeItem("role");
    alert("Logged out successfully!");
    window.location.href = "../index.html";
});
