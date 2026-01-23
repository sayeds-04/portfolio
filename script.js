document.addEventListener("DOMContentLoaded", function () {
  const sidemenu = document.getElementById("sidemenu");

  window.openmenu = function () {
    sidemenu.style.right = "0";
  };

  window.closemenu = function () {
    sidemenu.style.right = "-200px";
  };

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
      sidemenu.style.right = "-200px";
    });
  });
const themeToggle = document.getElementById("theme-toggle");

// Load saved theme
if (localStorage.getItem("theme")) {
  document.body.setAttribute("data-theme", localStorage.getItem("theme"));
  themeToggle.textContent = localStorage.getItem("theme") === "light" ? "🌙" : "☀️";
}

// Toggle function
themeToggle.addEventListener("click", () => {
  const currentTheme = document.body.getAttribute("data-theme");
  if (currentTheme === "light") {
    document.body.setAttribute("data-theme", "dark");
    themeToggle.textContent = "🌙";
    localStorage.setItem("theme", "dark");
  } else {
    document.body.setAttribute("data-theme", "light");
    themeToggle.textContent = "☀️";
    localStorage.setItem("theme", "light");
  }
});
});
