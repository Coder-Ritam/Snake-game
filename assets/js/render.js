import { direction } from "./movement.js";

const blocks = [];
const blockHeight = 50;
const blockWidth = 50;
let intervalId = null;
let score = 0;
let time = "00:00";
let timerIntervalId = null;
let highScore = localStorage.getItem("highScore") || 0;

const board = document.querySelector(".board");
const modal = document.querySelector(".modal");
const gameOverModal = document.querySelector(".game-over");
const startGameModal = document.querySelector(".start-game");
const scoreElement = document.querySelector("#score");
const timeElement = document.querySelector("#time");
const highScoreElement = document.querySelector("#high-score");

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols),
};
let snake = [{ x: 1, y: 3 }];

function render() {
  let head = null;

  blocks[`${food.x}-${food.y}`].classList.add("food");

  if (direction === "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  } else if (direction === "right") {
    head = { x: snake[0].x, y: snake[0].y + 1 };
  } else if (direction === "down") {
    head = { x: snake[0].x + 1, y: snake[0].y };
  } else if (direction === "up") {
    head = { x: snake[0].x - 1, y: snake[0].y };
  }

  if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
    clearInterval(intervalId);

    modal.style.display = "flex";
    startGameModal.style.display = "none";
    gameOverModal.style.display = "flex";

    return;
  }

  // Food Consume Logic
  if (head.x == food.x && head.y == food.y) {
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    };
    blocks[`${food.x}-${food.y}`].classList.add("food");
    snake.unshift(head);

    score += 10;
    scoreElement.innerText = score;

    if (score > highScore) {
      highScore = score;
      localStorage.setItem("highScore", highScore.toString());
    }
  }

  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
  });
  snake.unshift(head);
  snake.pop();

  snake.forEach((segment) =>
    blocks[`${segment.x}-${segment.y}`].classList.add("fill")
  );
}

export function startRender() {
  highScoreElement.innerText = highScore;
  modal.style.display = "none";
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const block = document.createElement("div");
      block.classList.add("block");
      board.appendChild(block);
      blocks[`${row}-${col}`] = block;
    }
  }
  intervalId = setInterval(() => {
    render();
  }, 300);
  scoreElement.innerText = "0";
  timeElement.innerText = "00:00";
  timerIntervalId = setInterval(() => {
    let [min, sec] = time.split(":").map(Number);

    if (sec == 59) {
      min += 1;
      sec = 0;
    } else {
      sec += 1;
    }
    time = `${min}:${sec}`;
    timeElement.innerText = time;
  }, 1000);
}

export function refreshRender() {
  score = 0;
  time = "00:00";
  highScoreElement.innerText = highScore;

  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
  });
  snake = [{ x: 1, y: 3 }];
  food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols),
  };
  blocks[`${food.x}-${food.y}`].classList.remove("food");
  intervalId = setInterval(() => {
    render();
  }, 300);
  modal.style.display = "none";
}
