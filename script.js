const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const gameOverScreen = document.getElementById('gameOver');
const restartButton = document.getElementById('restartButton');
const speedSlider = document.getElementById('speedSlider');

const box = 20;
let snake;
let food;
let score;
let d;
let game;

function init() {
    snake = [];
    snake[0] = { x: 10 * box, y: 10 * box };

    food = {
        x: Math.floor(Math.random() * 20) * box,
        y: Math.floor(Math.random() * 20) * box
    };

    score = 0;
    d = undefined;
    
    gameOverScreen.style.display = 'none';
    
    if (game) {
        clearInterval(game);
    }
    let speed = 250 - speedSlider.value;
    game = setInterval(draw, speed);
}

speedSlider.addEventListener('input', () => {
    if (game) { // only change speed if game is running
        clearInterval(game);
        let speed = 250 - speedSlider.value;
        game = setInterval(draw, speed);
    }
});

document.addEventListener('keydown', direction);
restartButton.addEventListener('click', init);

function direction(event) {
    let key = event.keyCode;
    if (key == 37 && d != 'RIGHT') {
        d = 'LEFT';
    } else if (key == 38 && d != 'DOWN') {
        d = 'UP';
    } else if (key == 39 && d != 'LEFT') {
        d = 'RIGHT';
    } else if (key == 40 && d != 'UP') {
        d = 'DOWN';
    }
}

function collision(head, array) {
    for (let i = 0; i < array.length; i++) {
        if (head.x == array[i].x && head.y == array[i].y) {
            return true;
        }
    }
    return false;
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = (i == 0) ? '#9370DB' : '#BA55D3'; // MediumPurple head, MediumOrchid body
        ctx.fillRect(snake[i].x, snake[i].y, box, box);

        ctx.strokeStyle = '#483D8B'; // DarkSlateBlue
        ctx.strokeRect(snake[i].x, snake[i].y, box, box);
    }

    ctx.fillStyle = 'red';
    ctx.fillRect(food.x, food.y, box, box);

    if (d === undefined) {
        ctx.fillStyle = 'white';
        ctx.font = '45px Changa one';
        ctx.fillText(score, 2 * box, 1.6 * box);
        return;
    }

    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    if (d == 'LEFT') snakeX -= box;
    if (d == 'UP') snakeY -= box;
    if (d == 'RIGHT') snakeX += box;
    if (d == 'DOWN') snakeY += box;

    if (snakeX == food.x && snakeY == food.y) {
        score++;
        food = {
            x: Math.floor(Math.random() * 20) * box,
            y: Math.floor(Math.random() * 20) * box
        };
    } else {
        snake.pop();
    }

    let newHead = {
        x: snakeX,
        y: snakeY
    };

    if (snakeX < 0 || snakeX >= canvas.width || snakeY < 0 || snakeY >= canvas.height || collision(newHead, snake)) {
        clearInterval(game);
        gameOverScreen.style.display = 'block';
        return;
    }

    snake.unshift(newHead);

    ctx.fillStyle = 'white';
    ctx.font = '45px Changa one';
    ctx.fillText(score, 2 * box, 1.6 * box);
}

init();