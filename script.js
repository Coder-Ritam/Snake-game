const board = document.querySelector('.board');
const startButton = document.querySelector('.btn-start')
const blockHeight = 50
const blockWidth = 50
const modal = document.querySelector('.modal')
const startGameModal = document.querySelector('.start-game')
const gameOverModal = document.querySelector('.game-over')
const restartButton = document.querySelector('.btn-restart')

const highScoreElement = document.querySelector('#high-score')
const scoreElement = document.querySelector('#score')
const timeElement = document.querySelector('#time')


let touchstartX=0
let touchstartY=0
let touchendX=0
let touchendY=0  


let highScore = localStorage.getItem('highScore') || 0
let score = 0
let time = '00:00'

highScoreElement.innerText = highScore;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let intervalId = null
let timerIntervalId = null

let food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }

const blocks = []
let snake = [

    { x: 1, y: 3 }];

let direction = "down"

for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);
        blocks[`${row}-${col}`] = block
    }
}

function render() {

    let head = null

    blocks[`${food.x}-${food.y}`].classList.add('food')




    if (direction === "left") {
        head = { x: snake[0].x, y: snake[0].y - 1 }
    }
    else if (direction === "right") {
        head = { x: snake[0].x, y: snake[0].y + 1 }
    }
    else if (direction === "down") {
        head = { x: snake[0].x + 1, y: snake[0].y }
    }
    else if (direction === "up") {
        head = { x: snake[0].x - 1, y: snake[0].y }
    }

    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        clearInterval(intervalId)

        modal.style.display = 'flex';
        startGameModal.style.display = 'none'
        gameOverModal.style.display = 'flex'

        return;
    }

    // Food Consume Logic
    if (head.x == food.x && head.y == food.y) {
        blocks[`${food.x}-${food.y}`].classList.remove('food')
        food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }
        blocks[`${food.x}-${food.y}`].classList.add('food')
        snake.unshift(head)

        score += 10
        scoreElement.innerText = score

        if (score > highScore) {
            highScore = score
            localStorage.setItem('highScore', highScore.toString())
        }
    }

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill")
    })
    snake.unshift(head)
    snake.pop()

    snake.forEach(segment => (
        blocks[`${segment.x}-${segment.y}`].classList.add("fill")
    ))
}


addEventListener('keydown', (e) => {
    if (e.key === "ArrowUp") {
        direction = 'up'
    }
    else if (e.key === 'ArrowDown') {
        direction = 'down'
    }
    else if (e.key === 'ArrowLeft') {
        direction = 'left'
    }
    else if (e.key === 'ArrowRight') {
        direction = 'right'
    }
})

startButton.addEventListener('click', () => {
    modal.style.display = 'none'
    intervalId = setInterval(() => {
        render()
    }, 300)
    timerIntervalId = setInterval(() => {
        let [min, sec] = time.split(':').map(Number)

        if (sec == 59) {
            min += 1
            sec = 0
        } else {
            sec += 1
        }
        time = `${min}:${sec}`
        timeElement.innerText = time
    }, 1000)
})

restartButton.addEventListener('click', restartGame)

function restartGame() {
    direction = 'down'
    blocks[`${food.x}-${food.y}`].classList.remove('food')
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill")
    })

    score = 0
    time = '00:00'

    scoreElement.innerText = score
    timeElement.innerText = time
    highScoreElement.innerText = highScore

    modal.style.display = 'none'
    snake = [{ x: 1, y: 3 }]
    food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }
    intervalId = setInterval(() => {
        render()
    }, 300)
}




addEventListener('touchstart', (e) => {
    e.preventDefault()
    touchstartX = e.changedTouches[0].clientX
    touchstartY = e.changedTouches[0].clientY
})
addEventListener('touchend', (e) => {
    e.preventDefault()
    touchendX = e.changedTouches[0].clientX
    touchendY = e.changedTouches[0].clientY
    handleGestures()
})
function handleGestures() {
    let xDiff = touchendX - touchstartX
    let yDiff = touchendY - touchstartY
    
    // Minimum swipe distance threshold
    const minSwipeDistance = 30
    
    // Check if horizontal swipe is greater than vertical swipe
    if (Math.abs(xDiff) > Math.abs(yDiff)) {
        // Horizontal swipe
        if (Math.abs(xDiff) > minSwipeDistance) {
            if (xDiff > 0) {
                // Swiping right
                if (direction !== 'left') {
                    direction = 'right'
                }
            } else if (xDiff < 0) {
                // Swiping left
                if (direction !== 'right') {
                    direction = 'left'
                }
            }
        }
    } else {
        // Vertical swipe
        if (Math.abs(yDiff) > minSwipeDistance) {
            if (yDiff > 0) {
                // Swiping down
                if (direction !== 'up') {
                    direction = 'down'
                }
            } else if (yDiff < 0) {
                // Swiping up
                if (direction !== 'down') {
                    direction = 'up'
                }
            }
        }
    }
}