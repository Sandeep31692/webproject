// --- Sample credentials ---
// You can change these anytime
const users = [
  { role: "user", username: "user1", password: "user123" },
  { role: "admin", username: "admin1", password: "admin123" }
];

// Store them in LocalStorage (only once)
if (!localStorage.getItem("users")) {
  localStorage.setItem("users", JSON.stringify(users));
}

document.querySelector(".login-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const role = document.querySelector('input[name="role"]:checked').value;
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
  const user = storedUsers.find(
    (u) => u.username === username && u.password === password && u.role === role
  );

  if (user) {
    // Login success
    alert(`Welcome ${user.username}! You are logged in as ${user.role}.`);
    sessionStorage.setItem("loggedInUser", JSON.stringify(user));

    // Redirect based on role
    if (user.role === "admin") {
  window.location.href = "admin.html";
} else {
  window.location.href = "user.html";

}
  } else {
    alert("Invalid credentials. Please try again.");
  }
});
