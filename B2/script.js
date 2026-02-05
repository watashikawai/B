const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");

function addItem(text) {
  const li = document.createElement("li");
  li.className = "item";

  const span = document.createElement("span");
  span.textContent = text;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "del";
  btn.textContent = "삭제";

  li.append(span, btn);
  list.appendChild(li);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  addItem(text);
  input.value = "";
  input.focus();
});

list.addEventListener("click", (e) => {
  if (!e.target.classList.contains("del")) return;
  e.target.closest(".item").remove();
});