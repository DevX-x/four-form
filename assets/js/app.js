// Get references to forms and links
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const forgotForm = document.getElementById('forgot-form');
const welcomeScreen = document.getElementById('welcome-screen');
const changePasswordForm = document.getElementById('change-password-form');

const registerLink = document.getElementById('register-link');
const forgotLink = document.getElementById('forgot-link');
const backLinks = document.querySelectorAll('.back-link');
const logoutBtn = document.getElementById('logout-btn');
const changePasswordBtn = document.getElementById('change-password-btn');

// Function to show a specific form or screen and hide the others
function showForm(formToShow) {
    // Hide all forms and screens
    loginForm.classList.add('hidden');
    registerForm.classList.add('hidden');
    forgotForm.classList.add('hidden');
    welcomeScreen.classList.add('hidden');
    changePasswordForm.classList.add('hidden');

    // Show the desired form or screen
    formToShow.classList.remove('hidden');
}

// Listen for login form submission
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showForm(welcomeScreen);
});

// Listen for click on "Register" link
registerLink.addEventListener('click', (e) => {
    e.preventDefault();
    showForm(registerForm);
});

// Listen for click on "Forgot Password?" link
forgotLink.addEventListener('click', (e) => {
    e.preventDefault();
    showForm(forgotForm);
});

// Listen for click on "Back to Login" links
backLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        showForm(loginForm);
    });
});

// Listen for click on "Log out" button
logoutBtn.addEventListener('click', () => {
    showForm(loginForm);
});

// Listen for click on "Change Password" button
changePasswordBtn.addEventListener('click', () => {
    showForm(changePasswordForm);
});