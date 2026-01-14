import { startRender, refreshRender } from "./render.js";

const startButton = document.querySelector(".btn-start");
const restartButton = document.querySelector(".btn-restart");

restartButton.addEventListener("click", restartGame);

startButton.addEventListener("click", () => {
  startRender();
});

function restartGame() {
  refreshRender();
}
