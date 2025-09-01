const container = document.getElementsByClassName("container");
const registerBtn = document.getElementById("register");
const loginBtn = document.getElementById("login");

// Use localStorage to persist sign up and login state
// "signedUp" means user has signed up
// "loggedIn" means user is currently logged in
// "blocked" means user has logged out and cannot log in again

// Switch to sign up form
registerBtn.addEventListener("click", () => {
  if (localStorage.getItem("blocked") === "true") {
    alert("You cannot sign up again.");
    return;
  }
  container.classList.add("active");
});

// Switch to sign in form
loginBtn.addEventListener("click", () => {
  if (localStorage.getItem("blocked") === "true") {
    alert("You cannot log in again.");
    return;
  }
  container.classList.remove("active");
});

// Handle sign up
const signUpForm = document.querySelector('.sign-up form');
signUpForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (localStorage.getItem("blocked") === "true") {
    alert("You cannot sign up again.");
    return;
  }
  if (localStorage.getItem("signedUp") === "true") {
    alert("You have already signed up. Please log in.");
    container.classList.remove("active");
    return;
  }
  localStorage.setItem("signedUp", "true");
  alert("Sign up successful! Please log in.");
  container.classList.remove("active"); // Switch to login form
});

// Handle login
const loginForm = document.querySelector('.sign-in form');
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  localStorage.setItem("loggedIn", "true");
  window.location.href = 'index.html'; // redirect to index.html
});

// Handle logout (should be called from index.html's logout button)
window.logout = function() {
  // Block further login attempts
  localStorage.setItem("blocked", "true");
  localStorage.removeItem("loggedIn");
  alert("You have been logged out. You cannot log in again.");
  window.location.href = "login.html"; // or wherever your login page is
}

// On page load, if blocked, prevent access to login/signup
document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("blocked") === "true") {
    // Optionally, redirect to a blocked page or show a message
    if (window.location.pathname.endsWith("index.html")) {
      alert("You cannot access the site again after logging out.");
      window.location.href = "login.html"; // or a blocked page
    }
  }
});
