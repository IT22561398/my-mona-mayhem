(function () {
  const saved = localStorage.getItem("theme");
  if (saved) {
    document.documentElement.setAttribute("data-theme", saved);
  }
})();

function updateToggleIcon() {
  const btn = document.querySelector(".theme-toggle");
  if (!btn) return;
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  btn.innerHTML = isLight ? "🌙 Dark" : "☀️ Light";
}

document.addEventListener("DOMContentLoaded", updateToggleIcon);
