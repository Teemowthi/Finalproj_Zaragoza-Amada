const themeToggleBtn = document.getElementById("theme-toggle");


const content = document.querySelector(".content");
const footer = document.querySelector(".footer");
const footerb1 = document.querySelector(".footer-box1")


const currentTheme = localStorage.getItem("theme");
if (currentTheme === "green") {
  content.classList.add("green-theme");
  footer.classList.add("green-theme");
  footerb1.classList.add("green-theme");
}

themeToggleBtn.addEventListener("click", () => {
    content.classList.toggle("green-theme");
    footer.classList.toggle("green-theme");
    footerb1.classList.toggle("green-theme");


  if (content.classList.contains("green-theme")) {
    localStorage.setItem("theme", "green");
  } else {
    localStorage.setItem("theme", "light");
  }

  
});
