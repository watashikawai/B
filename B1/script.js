const pw = document.getElementById("pw");
const statusEl = document.getElementById("status");


function getLevel(v) {
  const hasUpper = /[A-Z]/.test(v);
  const hasDigit = /\d/.test(v);
  const hasSpecial = /[^A-Za-z0-9]/.test(v);


  if (v.length >= 8 && hasUpper && hasDigit && hasSpecial) return "strong";
  if (v.length >= 6 && hasUpper && hasDigit) return "medium";
  return "weak";
}


function render(level) {
  const text = level === "strong" ? "강함" : level === "medium" ? "보통" : "약함";


  pw.dataset.level = level;
  statusEl.className = `status ${level}`;
  statusEl.textContent = text;
}


pw.addEventListener("input", () => {
  render(getLevel(pw.value));
});


render("weak");


