const countEl = document.getElementById("count-el");
const button = document.getElementById("increment-btn");
const saveBtn = document.getElementById("save-btn");
const saveEl = document.getElementById("save-el");

let count= 0;

function increment() {
  count = count + 1;
  countEl.textContent = count;
}

button.addEventListener("click", increment);

function save() {
 let countStr = count + " - ";
 saveEl.textContent += countStr;
 countEl.textContent = 0;
 count = 0;
 
}
saveBtn.addEventListener("click", save)

