// Welcome message
window.addEventListener("load", function () {
    console.log("Welcome to Divya Kannan's Portfolio!");
});

// Project button
function showProjects() {
    document.getElementById("projects").scrollIntoView({
        behavior: "smooth"
    });
}

// Contact message
function showMessage() {
    alert("Thank you for visiting my portfolio!");
}