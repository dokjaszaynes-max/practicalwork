const highlightBtn = document.querySelector("#highlightBtn");
const statusText = document.querySelector("#statusText");
const firstCard = document.querySelector(".custom-card-lavender");

function updateViewportInfo() {
  statusText.textContent = `Current viewport width: ${window.innerWidth}px`;
}

highlightBtn.addEventListener("click", () => {
  firstCard.classList.toggle("card-selected");

  const isSelected = firstCard.classList.contains("card-selected");
  highlightBtn.textContent = isSelected
    ? "Remove Highlight"
    : "Highlight First Card";
});

window.addEventListener("resize", updateViewportInfo);
updateViewportInfo();