function signup() {
  const user = document.getElementById("signupUser").value.trim();
  const pass = document.getElementById("signupPass").value.trim();
  const role = document.getElementById("role").value;

  if (!user || !pass) {
    alert("Please fill all fields");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.some(u => u.username === user)) {
    alert("Username already exists");
    return;
  }

  users.push({ username: user, password: pass, role: role });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Signup successful!");
  window.location.href = "index.html";
}

function login() {
  const user = document.getElementById("loginUser").value.trim();
  const pass = document.getElementById("loginPass").value.trim();

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const validUser = users.find(u => u.username === user && u.password === pass);

  if (!validUser) {
    alert("Invalid username or password");
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify(validUser));
  window.location.href = "dashboard.html";
}

function checkAuth() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (!currentUser) {
    alert("Please login first");
    window.location.href = "index.html";
    return;
  }

  document.getElementById("welcome").innerText =
    `Welcome ${currentUser.username} (${currentUser.role})`;

  if (currentUser.role === "admin") {
    document.getElementById("adminPanel").style.display = "block";
  }
}

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}