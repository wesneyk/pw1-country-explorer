const button = document.querySelector("#theme-button");

function setTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark");
    button.textContent = "Light theme";
  } else {
    document.body.classList.remove("dark");
    button.textContent = "Dark theme";
  }
}

setTheme(localStorage.getItem("theme"));

button.addEventListener("click", function () {
  const isDark = document.body.classList.contains("dark");
  const newTheme = isDark ? "light" : "dark";
  setTheme(newTheme);
  localStorage.setItem("theme", newTheme);
});
