// Change the name shown in the header from the Settings form

const form = document.getElementById("settings-form");
const nameInput = document.getElementById("name-input");
const headerName = document.getElementById("header-name");
const avatar = document.getElementById("avatar");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const newName = nameInput.value.trim();
  if (newName === "") {
    message.textContent = "Please enter a name.";
    return;
  }

  headerName.textContent = newName;
  avatar.textContent = newName[0].toUpperCase();
  message.textContent = "Name updated!";
});
