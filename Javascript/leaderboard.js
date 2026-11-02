// get leaderboard data
let leaderboard = JSON.parse(localStorage.getItem('rioLeaderboard')) || []

// remove players without a name
leaderboard = leaderboard.filter(player => player.username)

// put players with the highest score first
leaderboard.sort((player1, player2) => player2.score - player1.score)

// get the table
const leaderboardBody = document.querySelector('#leaderboardData')

// check each player
leaderboard.forEach((player, index) => {

    // make a new row
    const row = document.createElement('tr')

    // player position
    const rankCell = document.createElement('td')
    rankCell.textContent = index + 1

    // player name
    const playerCell = document.createElement('td')
    playerCell.textContent = player.username

    // player score
    const scoreCell = document.createElement('td')
    scoreCell.textContent = player.score || 0

    // put everything in the row
    row.appendChild(rankCell)
    row.appendChild(playerCell)
    row.appendChild(scoreCell)

    // put the row in the table
    leaderboardBody.appendChild(row)
})