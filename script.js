const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Player
const player = {
    x: 50,
    y: canvas.height - 50,
    width: 50,
    height: 50,
    color: 'blue',
    dy: 0,
    jumpStrength: 12,
    isJumping: false,
    gravity: 0.6
};

// Game variables
const obstacles = [];
let frame = 0;
let coins = 0;

// Image assets (replace 'path/to/image.png' with your actual image files)
const playerImg = new Image();
// playerImg.src = 'path/to/player-image.png'; // Uncomment when you have an image

const billboardImg = new Image();
// billboardImg.src = 'path/to/billboard-image.png'; // Uncomment when you have an image


// --- Player Functions ---
function drawPlayer() {
    // Fallback to drawing a rectangle if the image is not loaded
    if (playerImg.complete && playerImg.naturalHeight !== 0) {
        ctx.drawImage(playerImg, player.x, player.y, player.width, player.height);
    } else {
        ctx.fillStyle = player.color;
        ctx.fillRect(player.x, player.y, player.width, player.height);
    }
}

function jump() {
    if (!player.isJumping) {
        player.dy = -player.jumpStrength;
        player.isJumping = true;
    }
}

function applyGravity() {
    player.y += player.dy;
    player.dy += player.gravity;

    // Prevent falling through the floor
    if (player.y + player.height > canvas.height) {
        player.y = canvas.height - player.height;
        player.dy = 0;
        player.isJumping = false;
    }
}

// --- Obstacle Functions ---
function handleObstacles() {
    // Add new obstacle every 100 frames
    if (frame % 100 === 0) {
        obstacles.push({
            x: canvas.width,
            y: canvas.height - 70,
            width: 30,
            height: 70,
            color: 'red'
        });
    }

    for (let i = 0; i < obstacles.length; i++) {
        const obstacle = obstacles[i];
        obstacle.x -= 4; // Move obstacle to the left

        // Draw obstacle
        if (billboardImg.complete && billboardImg.naturalHeight !== 0) {
            ctx.drawImage(billboardImg, obstacle.x, obstacle.y, obstacle.width, obstacle.height);
        } else {
            ctx.fillStyle = obstacle.color;
            ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
        }

        // Collision detection
        if (
            player.x < obstacle.x + obstacle.width &&
            player.x + player.width > obstacle.x &&
            player.y < obstacle.y + obstacle.height &&
            player.y + player.height > obstacle.y
        ) {
            // Game Over
            alert('Game Over! Monedas: ' + coins);
            document.location.reload();
        }

        // Increment coins when obstacle is passed
        if (obstacle.x + obstacle.width < player.x && !obstacle.passed) {
            coins++;
            obstacle.passed = true;
        }

        // Remove obstacles that have gone off-screen
        if (obstacle.x + obstacle.width < 0) {
            obstacles.splice(i, 1);
            i--;
        }
    }
}

// --- Game Loop ---
function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawPlayer();
    applyGravity();
    handleObstacles();

    // Draw Coin
    ctx.fillStyle = 'black';
    ctx.font = '20px Arial';
    ctx.fillText('Monedas: ' + coins, 10, 25);

    frame++;
    requestAnimationFrame(gameLoop);
}

// --- Event Listeners ---
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        jump();
    }
});

// Start the game
gameLoop();

// --- Future Coupon System Integration ---
// To integrate the coupon system, you would typically:
// 1. Add a button to the HTML to open a "Coupon Store" modal.
//    e.g., <button id="couponStoreBtn">Canjear Monedas</button>
//
// 2. Add an event listener for that button in the JavaScript.
//    document.getElementById('couponStoreBtn').addEventListener('click', () => {
//        // Pause the game
//        // Show the coupon store UI
//        // Fetch available coupons from a backend API
//    });
//
// 3. The `coins` variable holds the player's current balance. This can be
//    sent to the backend when a purchase is made to verify the transaction.
//
// 4. Create a UI to display the coupons, their costs, and allow the user
//    to redeem them. This would likely involve making another API call.
