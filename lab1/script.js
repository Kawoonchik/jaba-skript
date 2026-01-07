const titleElement = document.getElementById("main-title");
const buttonElement = document.getElementById("action-button");
titleElement.textContent = "Hello world!";
buttonElement.onclick = function() {
    console.log("Ім'я студента: [Твоє Ім'я]");
};