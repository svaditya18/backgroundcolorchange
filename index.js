function changeColor() {
  const colors = ["#FF5733", "#33FF57", "#3357FF", "#FF33A6", "#FFD133", "#33FFF5"];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  document.body.style.backgroundColor = randomColor;
}
