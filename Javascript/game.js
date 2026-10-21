const canvas = document.querySelector('canvas')
const c = canvas.getContext('2d')

canvas.width = 1000
canvas.height = 500

const gravity = 1.5
class Player {

    // Set the property associate with my player
    constructor() {
        this.position = {
            x: 100,
            y: 100,
        }
        this.velocity = { // measurement for the player position
            x: 0,
            y: 0 // pushing the player down
        }
        this.width = 30
        this.height = 30
    }

    // Define the player or Drw the player
    draw() {
        c.fillStyle = 'red' // our Player color
        c.fillRect(this.position.x, this.position.y, this.width, this.height)
    }
    update() {
        this.position.x += this.velocity.x
        this.position.y += this.velocity.y
        this.draw()

        if (this.position.y + this.height + this.velocity.y <= canvas.height)
            this.velocity.y += gravity
        else this.velocity.y = 0
    }
}
// platform

class Platform {
    constructor(x, y, width, height) {
        this.position = {
            x: x,
            y: y
        }
        this.width = width
        this.height = height
    }

    draw() {
        c.fillStyle = 'blue' // Give the color to our object
        c.fillRect(this.position.x, this.position.y, this.width, this.height)
    }
}
// coins Placement


class Coin {
    constructor(x, y) {
        this.position = {
            x: x,
            y: y
        }
        this.width = 30
        this.height = 30
        this.isCollected = false
    }



    draw() {
        if (this.isCollected === false) {
            c.fillStyle = 'yellow'
            c.fillRect(this.position.x, this.position.y, this.width, this.height)

        }
    }
}


// implement player class

const player = new Player()
let score = 0
const platform = [new Platform(200, 290, 200, 40),
    new Platform(420, 179, 200, 40),
    new Platform(670, 300, 200, 40),
    new Platform(0, 440, 1200, 90), // the main platform
]
const coin = [new Coin(100, 400),
    new Coin(600, 50),
    new Coin(500, 390),
]

const keys = {

    right: {
        pressed: false
    },
    left: {
        pressed: false
    }
}

// animate loop
function animate() {
    requestAnimationFrame(animate)
    c.clearRect(0, 0, canvas.width, canvas.height) // clear our canvas (shape)
    player.update()
    for (i = 0; i < platform.length; i++) {
        platform[i].draw()
    }

    if (keys.right.pressed) {
        player.velocity.x = 5
    } else if (keys.left.pressed) {
        player.velocity.x = -5
    } else player.velocity.x = 0

    // draw Coin
    for (i = 0; i < coin.length; i++) {
        coin[i].draw()
    }

    // platform collision detection
    for (i = 0; i < platform.length; i++) {
        platform[i].draw()

        if (player.position.y + player.height <= platform[i].position.y && player.position.y + player.height + player.velocity.y >= platform[i].position.y && player.position.x + player.width >= platform[i].position.x && player.position.x <= platform[i].position.x + platform[i].width) {
            player.velocity.y = 0
        }
    }
    // Coin collision detection
    for (i = 0; i < coin.length; i++) {
        coin[i].draw()

        if (coin[i].isCollected === false) {
            if (player.position.y + player.height >= coin[i].position.y && player.position.y <= coin[i].position.y + coin[i].height && player.position.x + player.width >= coin[i].position.x && player.position.x <= coin[i].position.x + coin[i].width) {
                score++
                coin[i].isCollected = true
            }
        }
    }
}
animate()

// Player movement

addEventListener('keydown', ({
    keyCode
}) => {
    // Determine Which Key is pressed
    switch (keyCode) {
        case 38:
            console.log('Up')
            player.velocity.y -= 13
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

    console.log(keys.right.pressed)
})

addEventListener('keyup', ({
    keyCode
}) => {
    // Determine Which Key is pressed
    switch (keyCode) {
        case 38:
            console.log('Up')
            player.velocity.y -= 20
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