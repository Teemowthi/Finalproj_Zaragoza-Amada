const themeToggleBtn = document.getElementById("theme-toggle");

const content = document.querySelector(".content");
const footer = document.querySelector(".footer");
const footerb1 = document.querySelector(".footer-box1");
const headerImg = document.querySelector(".content-img img");
const logoImg = document.querySelector(".footer-box1 img");

const currentTheme = localStorage.getItem("theme");

if (currentTheme === "green") {
  content.classList.add("green-theme");
  footer.classList.add("green-theme");
  footerb1.classList.add("green-theme");
  headerImg.src = "green-header.png";
  logoImg.src = "green-logo.png";
}

themeToggleBtn.addEventListener("click", () => {
  content.classList.toggle("green-theme");
  footer.classList.toggle("green-theme");
  footerb1.classList.toggle("green-theme");

  if (content.classList.contains("green-theme")) {
    headerImg.src = "green-header.png";
    logoImg.src = "green-logo.png";
    localStorage.setItem("theme", "green");
  } else {
    headerImg.src = "final-header.png";
    logoImg.src = "final-logo.png";
    localStorage.setItem("theme", "light");
  }
});
