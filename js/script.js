// TK4 - Tab View
function openTab(tabName) {
  document
    .querySelectorAll(".tab-content")
    .forEach((c) => (c.style.display = "none"));
  document.getElementById(tabName).style.display = "block";
}

// TK5 - Accordion
function toggleAccordion(id) {
  const content = document.getElementById(id);
  content.classList.toggle("active");
  content.style.maxHeight = content.classList.contains("active")
    ? content.scrollHeight + "px"
    : "0";
}

// K3 - Kiểm tra mật khẩu
document.getElementById("reg-form")?.addEventListener("submit", function (e) {
  const p1 = document.getElementById("pass1").value;
  const p2 = document.getElementById("pass2").value;
  if (p1 !== p2) {
    e.preventDefault();
    document.getElementById("error-msg").textContent = "Mật khẩu không khớp!";
  } else {
    document.getElementById("error-msg").textContent = "";
  }
});

// K7 - Parallax
window.addEventListener("scroll", function () {
  const scrolled = window.scrollY;
  const parallax = document.getElementById("parallax-bg");
  if (parallax) {
    parallax.style.transform = "translateY(" + scrolled * 0.5 + "px)";
  }
});

// K8 - BMI
function calculateBMI() {
  const w = parseFloat(document.getElementById("weight").value);
  const h = parseFloat(document.getElementById("height").value);
  const bmi = w / (h * h);
  let result = "";

  if (bmi < 18.5) result = "Thiếu cân";
  else if (bmi < 25) result = "Bình thường";
  else result = "Thừa cân";

  document.getElementById("bmi-result").textContent =
    "BMI = " + bmi.toFixed(2) + " (" + result + ")";
}
