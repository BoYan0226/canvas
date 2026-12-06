const canvas = document.getElementById("canvas");
const sound = document.getElementById("sound");
const keys = document.querySelectorAll(".key");

function playSound() {
  sound.cloneNode().play().catch(function () {});
}

function fade(key) {
  key.classList.remove("on");
  key.classList.add("fade");
}

window.addEventListener("keydown", function (event) {
  if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
  if (event.code === "Backspace") {
    event.preventDefault();
    for (const key of keys) key.classList.remove("on", "fade");
    canvas.classList.remove("hit");
    playSound();
    return;
  }
  const key = document.getElementById(event.code);
  if (!key) return;
  event.preventDefault();
  key.classList.remove("fade");
  key.classList.add("on");
  playSound();
  canvas.classList.remove("hit");
  void canvas.offsetWidth;
  canvas.classList.add("hit");
});

window.addEventListener("keyup", function (event) {
  const key = document.getElementById(event.code);
  if (key && key.classList.contains("on")) fade(key);
});

window.addEventListener("blur", function () {
  for (const key of keys) {
    if (key.classList.contains("on")) fade(key);
  }
});
