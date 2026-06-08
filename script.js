alert("Welcome to Clyde's Portfolio!");
function showInfo() {
    alert("I am a BSIT student passionate about web development.");
}
function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    const btn = document.getElementById("themeBtn");

    if(document.body.classList.contains("dark-mode")){
        btn.innerText = "Light Mode";
    } else {
        btn.innerText = "Dark Mode";
    }
}
function contactMe() {alert("Email: clydedevocionponio@gmail.com");}