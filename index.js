function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}





function randomColor() {
  return `rgb(
  ${randomNumber(0, 255)},
  ${randomNumber(0, 255)},
  ${randomNumber(0, 255)})`
}
const container = document.querySelector('.container');
container.addEventListener('click', function (event) {
  const canvas = document.createElement("div");
  canvas.classList.add("newElement");

  const size = randomNumber(40, 120);
  canvas.style.width = size + "px";
  canvas.style.height = size + "px";
  canvas.style.backgroundColor = randomColor();

  const rect = container.getBoundingClientRect();

  canvas.style.left = (event.clientX - rect.left - size / 2) + "px";
  canvas.style.top = (event.clientY - rect.top - size / 2) + "px";

  container.appendChild(canvas);


})