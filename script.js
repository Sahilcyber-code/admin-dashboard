const themeBtn = document.getElementById("themeBtn");


if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
} else {
  document.body.classList.remove("dark");
}


if (themeBtn) {
  themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark");

    
    if (document.body.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }
    
    console.log("Theme toggled to:", localStorage.getItem("theme"));
  });
}
