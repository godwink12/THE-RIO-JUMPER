const canvas = document.querySelector('canvas')
const c = canvas.getContext('2d')

canvas.width = innerWidth
canvas.height = innerHeight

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
    constructor() {
        this.position = {
            x: 0,
            y:0
        }
        this.width = 200
        this.height = 20
    }

    draw() {
        c.fillStyle = 'blue'
        c.fillRect(this.position.x, this.position.y, this.width, this.height)
    }
}

// implement player class

const player = new Player()
const platform = new Platform()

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
    platform.draw()

    if (keys.right.pressed){
        player.velocity.x = 5
    } else if (keys.left.pressed){
        player.velocity.x = -5
    } else player.velocity.x = 0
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
            player.velocity.y -= 20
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