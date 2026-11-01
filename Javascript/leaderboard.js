// get leaderboard data
let leaderboard = JSON.parse(localStorage.getItem('rioLeaderboard')) || []

// put the fastest players first
leaderboard.sort((player1, player2) => player1.time - player2.time)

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

    // player time
    const timeCell = document.createElement('td')
    timeCell.textContent = player.time.toFixed(1) + "s"

    // put everything in the row
    row.appendChild(rankCell)
    row.appendChild(playerCell)
    row.appendChild(timeCell)

    // put the row in the table
    leaderboardBody.appendChild(row)
});