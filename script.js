// Saves the display name / role from the Settings form and updates the header.
(function () {
  var form = document.getElementById("settings-form");
  var nameEl = document.querySelector(".profile-text strong");
  var roleEl = document.querySelector(".profile-text span");
  var avatarEl = document.querySelector(".profile .avatar");
  var nameInput = document.getElementById("s-name");
  var roleInput = document.getElementById("s-role");

  function initials(name) {
    var parts = name.trim().split(/\s+/);
    var first = parts[0] ? parts[0][0] : "";
    var last = parts.length > 1 ? parts[parts.length - 1][0] : "";
    return (first + last).toUpperCase();
  }

  function apply(name, role) {
    nameEl.textContent = name;
    roleEl.textContent = role;
    avatarEl.textContent = initials(name);
    nameInput.value = name;
    roleInput.value = role;
  }

  // load saved values (if the browser allows storage)
  try {
    var saved = JSON.parse(localStorage.getItem("orbit-profile"));
    if (saved && saved.name) apply(saved.name, saved.role);
  } catch (e) {}

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = nameInput.value.trim();
    var role = roleInput.value.trim();
    apply(name, role);
    try { localStorage.setItem("orbit-profile", JSON.stringify({ name: name, role: role })); } catch (e) {}
    window.location.hash = "";   // closes the modal
  });
})();
