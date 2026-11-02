const canvas = document.querySelector('canvas') // get the canvas
const c = canvas.getContext('2d') // use 2d to draw

// canvas size
canvas.width = 1000
canvas.height = 500

// background image
const background = new Image()
background.src = 'images/background0.png'

const gravity = 1.5 // make the player fall down

// parent class for player and enemies
class Character {
    constructor(x, y, speedX, speedY) {
        this.position = { x: x, y: y }
        this.velocity = { x: speedX, y: speedY }
    }

    // move the character
    move() {
        this.position.x += this.velocity.x
        this.position.y += this.velocity.y
    }
}

// player gets movement from Character
class Player extends Character {

    // set up the player when the game starts
    constructor() {
        super(100, 100, 0, 0)

        // player size
        this.width = 99
        this.height = 100

        // zombie image
        this.image = new Image()
        this.image.src = 'images/zombie2VS8.png'

        // used for zombie animation
        this.frame = 0
        this.row = 0
        this.frameCounter = 0
    }

    // draw the zombie
    draw() {
        c.drawImage(this.image, this.frame, this.row, 100, 100, this.position.x - cameraX, this.position.y, this.width, this.height)
    }

    // update player movement and animation
    update() {
        // move using the parent class
        this.move()

        // count frames for animation
        this.frameCounter++

        if (this.frameCounter >= 10) {

            // walking right
            if (keys.right.pressed === true) {
                this.row = 100
                this.frame += 100

                // walking left
            } else if (keys.left.pressed === true) {
                this.frame += 100
                this.row = 200

                // standing still
            } else {
                this.frame = 100
                this.row = 0
            }

            // restart walking animation
            if (this.frame > 500) {
                this.frame = 300
            }

            // restart counter
            this.frameCounter = 0
        }

        this.draw()

        // gravity
        // add gravity so the player falls
        this.velocity.y += gravity
    }
}

// Enemy Class

// enemy also gets movement from Character
class Enemy extends Character {
    constructor(x, y, minX, maxX) {
        super(x, y, 2, 0)
        this.minX = minX
        this.maxX = maxX

        // enemy size
        this.width = 59
        this.height = 40
        this.isDefeated = false
    }

    draw() {
        c.fillStyle = 'blue'
        c.fillRect(this.position.x - cameraX, this.position.y, this.width, this.height)
    }

    update() {
        // move using the parent class
        this.move()

        this.draw() // the enemy 

        // turn the enemy around at the end of its path
        if (this.position.x >= this.maxX) {
            this.velocity.x = -2
        } else if (this.position.x <= this.minX) {
            this.velocity.x = 2
        }


    }
}

// platform class
class Platform {
    constructor(x, y, width, height) {
        // platform position
        this.position = {
            x: x,
            y: y
        }

        // platform size
        this.width = width
        this.height = height

        // Platform image
        this.image = new Image()
        if (currentLevel === 1) {
            this.image.src = 'images/tileset 1 - 1.png'
        } else if (currentLevel === 2) {
            this.image.src = 'images/concrete.png'
            this.frame = 0
            this.row = 0
            this.tileWidth = 128
            this.tileHeight = 128
        } else if (currentLevel === 3) {
            this.image.src = 'images/volcanic.png'

            this.frame = 0
            this.row = 0
            this.tileWidth = 0
            this.tileHeight = 0

            this.image.onload = () => {
                this.tileWidth = this.image.naturalWidth
                this.tileHeight = this.image.naturalHeight
            }
        }

        // used for platform
        this.frame = 0
        this.row = 0

        this.tileWidth = 94
        this.tileHeight = 94
    }

    // draw platform image
    draw() {
        if (currentLevel === 1) {
            c.drawImage(this.image, this.frame, this.row, this.tileWidth, this.tileHeight, this.position.x - cameraX, this.position.y, this.width, this.height)

        } else if (currentLevel === 2) {
            let tileSize = 100
            for (let x = 0; x < this.width; x += tileSize) {
                c.drawImage(this.image, this.frame, this.row, this.tileWidth, this.tileHeight, this.position.x - cameraX + x, this.position.y, tileSize, this.height)
            }
        } else if (currentLevel === 3) {
            // wait until the platform image is ready
            if (!this.image.complete || this.image.naturalWidth === 0) return

            let tileSize = 100

            for (let x = 0; x < this.width; x += tileSize) {
                // avoid drawing past the end of the platform
                let remainingWidth = Math.min(tileSize, this.width - x)

                c.drawImage(
                    this.image,
                    0, 0,
                    this.image.naturalWidth * (remainingWidth / tileSize),
                    this.image.naturalHeight,
                    this.position.x - cameraX + x,
                    this.position.y,
                    remainingWidth,
                    this.height
                )
            }
        }
    }
}

// coin class
class Coin {
    constructor(x, y) {
        // coin position
        this.position = {
            x: x,
            y: y
        }

        // coin size
        this.width = 30
        this.height = 30

        // check if coin was collected
        this.isCollected = false

        // coin image
        this.image = new Image()
        this.image.src = 'images/coin.png'
    }

    // draw coin if not collected
    draw() {
        if (this.isCollected === false) {

            c.drawImage(this.image, this.position.x - cameraX, this.position.y, this.width, this.height)
        }
    }
}


// VARIABLES
// create the player
const player = new Player()
let score = 0 // player score
let heart = 3 // number of Player chances
let canTakeDamage = true // player can take damage 
let gameActive = false // check if game started
let cameraX = 0 // direct camera
let currentLevel = 1
const loggedInUsrusername = sessionStorage.getItem('loggedInUsrusername')
document.querySelector('#playerName').textContent = "Player: " + (loggedInUsrusername || "Guest")

// load the platforms, enemies and coins for a level
function loadLevel(level) {
    level1Music.pause()
    level2Music.pause()
    level3Music.pause()
    level1Music.currentTime = 0
    level2Music.currentTime = 0
    level3Music.currentTime = 0
    document.querySelector("#levelNumber").textContent = level
    if (level === 1) {
        level1Music.play()
        platform = [
            // Air platform
            new Platform(200, 290, 200, 40),
            new Platform(420, 179, 200, 40),
            new Platform(670, 300, 200, 40),
            new Platform(1590, 250, 490, 40),
            new Platform(2256, 179, 200, 40),
            new Platform(2590, 250, 490, 40),

            // main ground
            new Platform(-14, 440, 1200, 90),
            new Platform(1255, 420, 1200, 90),
            new Platform(3255, 420, 1200, 90),
        ]

        enemy = [
            new Enemy(200, 400, 200, 500),
            new Enemy(1200, 400, 1200, 1500),
        ]

        coin = [
            new Coin(300, 200),
            new Coin(600, 50),
            new Coin(500, 390),
            new Coin(2332, 120),
            new Coin(2872, 120),
        ]

        finishX = 3570

        background.src = 'images/background0.png'
    } else if (level === 2) {
        level2Music.play()
        platform = [ // main ground
            new Platform(-14, 440, 1200, 90),
            new Platform(1386, 440, 800, 90),
            new Platform(2386, 420, 650, 90),
            new Platform(3236, 440, 700, 90),
            new Platform(4136, 420, 1000, 90),

            //Air platform
            new Platform(350, 310, 200, 40),
            new Platform(700, 220, 180, 40),
            new Platform(1550, 300, 200, 40),
            new Platform(1900, 220, 180, 40),
            new Platform(2500, 280, 200, 40),
            new Platform(2800, 190, 180, 40),
            new Platform(3400, 300, 200, 40),
            new Platform(3750, 210, 180, 40),
            new Platform(4350, 290, 200, 40),
            new Platform(4650, 200, 180, 40),
        ]

        enemy = [
            new Enemy(500, 400, 300, 800),
            new Enemy(1700, 400, 1500, 2000),
            new Enemy(3500, 400, 3300, 3800),
        ]

        coin = [
            new Coin(430, 260),
            new Coin(770, 170),
            new Coin(1630, 250),
            new Coin(1980, 170),
            new Coin(2880, 140),
            new Coin(3830, 160),
            new Coin(4730, 150),
        ]

        finishX = 5000
        background.src = 'images/background1.png'
    } else if (level === 3) {
        level3Music.play()
        platform = [
            // MAIN GROUND — volcanic islands
            new Platform(-14, 440, 950, 90),
            new Platform(1200, 440, 700, 90),
            new Platform(2150, 420, 650, 90),
            new Platform(3050, 440, 600, 90),
            new Platform(3950, 420, 650, 90),
            new Platform(4900, 440, 850, 90),
            new Platform(6050, 420, 900, 90),

            // AIR PLATFORMS — volcanic stepping stones
            new Platform(300, 310, 200, 40),
            new Platform(650, 210, 180, 40),

            // First lava crossing
            new Platform(950, 340, 180, 40),
            new Platform(1120, 270, 180, 40),

            // Second section
            new Platform(1450, 310, 200, 40),
            new Platform(1750, 220, 180, 40),
            new Platform(1940, 320, 180, 40),

            // Second lava crossing
            new Platform(2350, 290, 200, 40),
            new Platform(2650, 200, 180, 40),
            new Platform(2850, 310, 180, 40),

            // Third section
            new Platform(3250, 300, 200, 40),
            new Platform(3550, 210, 180, 40),
            new Platform(3750, 330, 180, 40),

            // Fourth section
            new Platform(4200, 290, 200, 40),
            new Platform(4500, 200, 180, 40),
            new Platform(4700, 310, 180, 40),

            // Final volcanic challenge
            new Platform(5100, 300, 200, 40),
            new Platform(5450, 210, 180, 40),
            new Platform(5800, 320, 200, 40),
            new Platform(6150, 290, 200, 40),
            new Platform(6500, 200, 180, 40),
        ]

        enemy = [
            new Enemy(300, 400, 200, 750),
            new Enemy(1400, 400, 1300, 1750),
            new Enemy(2300, 380, 2200, 2650),
            new Enemy(3200, 400, 3150, 3550),
            new Enemy(4100, 380, 4050, 4500),
            new Enemy(5100, 400, 5000, 5550),
            new Enemy(6250, 380, 6150, 6700),
        ]

        coin = [
            new Coin(380, 260),
            new Coin(730, 160),
            new Coin(1030, 290),
            new Coin(1530, 260),
            new Coin(1830, 170),
            new Coin(2430, 240),
            new Coin(2730, 150),
            new Coin(3330, 250),
            new Coin(3630, 160),
            new Coin(4280, 240),
            new Coin(4580, 150),
            new Coin(5180, 250),
            new Coin(5530, 160),
            new Coin(6230, 240),
            new Coin(6580, 150),
        ]

        finishX = 6700

        background.src = 'images/background2.png'
    }
}

// create enemy's
let enemy = [ //new Enemy(200, 400),
    //new Enemy(1200, 400),
]

// create platforms
let platform = [

]

// create coins
let coin = [

]

// check which keys are pressed
const keys = {
    right: {
        pressed: false
    },
    left: {
        pressed: false
    }
}

let finishX = 3570
let startTime = performance.now()
let finalTime = null
let hasWon = false
// save the player's score and time
function saveResult() {
    // guests are not added to the leaderboard
    if (!loggedInUsrusername) return

    let leaderboard = JSON.parse(localStorage.getItem('rioLeaderboard')) || []
    const existingPlayer = leaderboard.find(player => player.username === loggedInUsrusername)

    if (existingPlayer) {
        // keep the highest score, or faster time for the same score
        if (score > existingPlayer.score ||
            (score === existingPlayer.score && (existingPlayer.time === null || finalTime < existingPlayer.time))) {
            existingPlayer.score = score
            existingPlayer.time = finalTime
        }
    } else {
        // add the player if they are not there yet
        leaderboard.push({ username: loggedInUsrusername, score: score, time: finalTime })
    }

    localStorage.setItem('rioLeaderboard', JSON.stringify(leaderboard))
}

// sounds
const coinSound = new Audio('sounds/coin.mp3')
const jumpSound = new Audio('sounds/jump.mp3')
const damageSound = new Audio('sounds/damage.mp3')
const victorySound = new Audio('sounds/victory.mp3')
const gameOverSound = new Audio('sounds/game_over.mp3')
// music
//Level 1 Music
const level1Music = new Audio('sounds/music/level1_mountains.mp3')
level1Music.loop = true
level1Music.volume = 0.3
// Level 2 music
const level2Music = new Audio('sounds/music/level2_city.mp3')
level2Music.loop = true
level2Music.volume = 0.3
// Level 3 music
const level3Music = new Audio('sounds/music/level3_volcano.mp3')
level3Music.loop = true
level3Music.volume = 0.3
// game loop
function animate() {

    // clear old drawings
    c.clearRect(0, 0, canvas.width, canvas.height)
    // draw background
    c.drawImage(background, 0, 0, canvas.width, canvas.height)

    // Timer
    // calculate how many seconds the player has played
    let elapsedTime = (performance.now() - startTime) / 1000
    c.font = "25px Arial"
    c.fillStyle = "black"
    c.textAlign = "right"
    c.fillText("Time: " + elapsedTime.toFixed(1) + "s", 980, 40)


    // update player
    player.update()
    console.log(player.position.y)
    // move the camera with the player, but not past the start
    cameraX = Math.max(0, player.position.x - canvas.width / 2)

    // display number of hearts
    c.font = "30px Arial"
    c.textAlign = "left"
    c.fillText("❤️".repeat(heart), 20, 40)



    // move player left or right
    if (keys.right.pressed) {
        player.velocity.x = 5
    } else if (keys.left.pressed) {
        player.velocity.x = -5
    } else player.velocity.x = 0

    // draw coins
    for (i = 0; i < coin.length; i++) {
        coin[i].draw()
    }

    // check platform collision
    for (i = 0; i < platform.length; i++) {
        platform[i].draw()

        // stop player from falling through platform
        // check if the player is landing on top of a platform
        if (player.position.y + player.height <= platform[i].position.y && player.position.y + player.height + player.velocity.y >= platform[i].position.y && player.position.x + player.width >= platform[i].position.x && player.position.x <= platform[i].position.x + platform[i].width) {
            player.velocity.y = 0
        }
    }

    // check coin collision
    for (i = 0; i < coin.length; i++) {

        if (coin[i].isCollected === false) {

            // check if player touches coin
            // check if the player touches a coin
            if (player.position.y + player.height >= coin[i].position.y && player.position.y <= coin[i].position.y + coin[i].height && player.position.x + player.width >= coin[i].position.x && player.position.x <= coin[i].position.x + coin[i].width) {

                coinSound.play()

                score++ // add 1 point
                document.querySelector('#score').textContent = score // show score
                coin[i].isCollected = true // remove coin
            }
        }
    }


    // finish line
    c.fillStyle = "white"
    c.fillRect(finishX - cameraX, 300, 10, 130)

    // assume all coins are collected until we find one left
    let allCoinsCollected = true
    for (let i = 0; i < coin.length; i++) {
        if (coin[i].isCollected === false) {
            allCoinsCollected = false
        }
    }
    // only finish when all coins are collected and player reaches the line
    if (allCoinsCollected && player.position.x + player.width >= finishX && player.position.x <= finishX + 10 && player.position.y + player.height >= 300 && player.position.y <= 430) {
        c.font = "60px Arial"
        c.textAlign = "center"
        c.fillStyle = "black"
        if (currentLevel === 1) {
            currentLevel += 1
            loadLevel(currentLevel)
            player.position.x = 100
            player.position.y = 100
            player.velocity.x = 0
            player.velocity.y = 0

            cameraX = 0

            requestAnimationFrame(animate)
            return
        } else if (currentLevel === 2) {
            currentLevel += 1
            loadLevel(currentLevel)
            player.position.x = 100
            player.position.y = 100
            player.velocity.x = 0
            player.velocity.y = 0

            cameraX = 0

            requestAnimationFrame(animate)
            return

        }
        hasWon = true
        victorySound.play()
        c.fillText("YOU WIN", 500, 250)
        finalTime = elapsedTime
        // save the result when the player wins
        saveResult()
        c.font = "30px Arial"
        c.fillText("Time:" + finalTime.toFixed(1) + "s", 500, 310)

        return
    }

    //check enemy collision
    for (i = 0; i < enemy.length; i++) {
        enemy[i].update()

        if (enemy[i].isDefeated === false) {
            if (player.position.y + player.height >= enemy[i].position.y && player.position.y <= enemy[i].position.y + enemy[i].height && player.position.x + player.width >= enemy[i].position.x && player.position.x <= enemy[i].position.x + enemy[i].width) {

                if (canTakeDamage === true) {
                    heart -= 1
                    canTakeDamage = false //player don't take damage after getting hit
                    //player take damage again after one second
                    setTimeout(() => {
                        canTakeDamage = true
                    }, 1000)
                }
            }
        }
    }

    // check heart
    if (player.position.y > canvas.height) {
        player.position.x = 100
        player.position.y = 100
        player.velocity.x = 0
        player.velocity.y = 0
        cameraX = 0

        heart -= 1
        damageSound.play()
    }
    if (heart <= 0) {
        // save coins and time even when the player loses
        finalTime = elapsedTime
        saveResult()
        gameOverSound.play()
        c.font = "60px Arial"
        c.textAlign = "center"
        c.fillText("GAME OVER", 500, 250) // Display Game over text
        return // end game 
    }


    // ask the browser to draw the next frame
    requestAnimationFrame(animate) // keep game running
}

loadLevel(currentLevel)
animate() // start game loop



// when a key is pressed
addEventListener('keydown', (event) => {
    if (gameActive === true) {
        event.preventDefault()
    } // stop browser actions

    // check which key is pressed
    switch (event.keyCode) {
        case 38:
            console.log('Up')
            player.velocity.y -= 13 // jump
            break
        case 40:
            console.log('down')
            break
        case 39:
            console.log('right')
            keys.right.pressed = true
            break
        case 37:
            console.log('left')
            keys.left.pressed = true
            break
    }

    if (event.key === "2") {
        currentLevel = 2

        loadLevel(currentLevel)

        player.position.x = 100
        player.position.y = 100
        player.velocity.x = 0
        player.velocity.y = 0
        cameraX = 0

    }

    if (event.key === "3") {
        currentLevel = 3

        loadLevel(currentLevel)

        player.position.x = 100
        player.position.y = 100
        player.velocity.x = 0
        player.velocity.y = 0
        cameraX = 0
    }
    // restart game after losing
    // restart only after winning or losing
    if (event.key === "r" && (heart === 0 || hasWon === true)) {
        heart = 3
        hasWon = false
        currentLevel = 1
        loadLevel(currentLevel)
        player.position.x = 100
        player.position.y = 100

        player.velocity.x = 0
        player.velocity.y = 0

        cameraX = 0

        score = 0
        document.querySelector('#score').textContent = score

        canTakeDamage = true
        startTime = performance.now()
        finalTime = null

        animate()
    }

    console.log(keys.right.pressed)
})

// when a key is released
addEventListener('keyup', ({
    keyCode
}) => {
    // check which key was released
    switch (keyCode) {
        case 38:
            console.log('Up')
            player.velocity.y -= 20
            jumpSound.play()
            break
        case 40:
            console.log('down')
            break
        case 39:
            console.log('right')
            keys.right.pressed = false
            break
        case 37:
            console.log('left')
            keys.left.pressed = false
            break
    }

    console.log(keys.right.pressed)
})

// start game when clicked
document.querySelector('.game').addEventListener('click',
    () => {
        gameActive = true
    })