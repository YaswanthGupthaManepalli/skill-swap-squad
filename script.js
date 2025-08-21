let isLogin = true;

// Toggle Login & Sign-Up
function toggleAuth() {
  const title = document.getElementById("auth-title");
  const toggleText = document.getElementById("toggle-auth");

  if (isLogin) {
    title.innerText = "Sign Up";
    toggleText.innerHTML = `Already have an account? <a href="#" onclick="toggleAuth()">Login</a>`;
    isLogin = false;
  } else {
    title.innerText = "Login";
    toggleText.innerHTML = `Don't have an account? <a href="#" onclick="toggleAuth()">Sign Up</a>`;
    isLogin = true;
  }
}

// Login Function
function login() {
  const username = document.getElementById("username").value;

  if (username.trim() === "") {
    alert("Please enter a username!");
    return;
  }

  document.getElementById("auth-container").style.display = "none";
  document.getElementById("dashboard").style.display = "block";
  document.getElementById("displayUser").innerText = username;
}

// Logout
function logout() {
  document.getElementById("dashboard").style.display = "none";
  document.getElementById("auth-container").style.display = "flex";
}

// Search Function
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  const profiles = document.querySelectorAll(".profile-card");

  searchInput.addEventListener("keyup", () => {
    const filter = searchInput.value.toLowerCase();
    profiles.forEach(profile => {
      const name = profile.querySelector("h3").innerText.toLowerCase();
      const skills = profile.querySelector("p").innerText.toLowerCase();
      profile.style.display = (name.includes(filter) || skills.includes(filter)) ? "block" : "none";
    });
  });
});
