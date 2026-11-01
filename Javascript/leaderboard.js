 let leaderboard = JSON.parse(localStorage.getItem('rioLeaderboard')) || []
 leaderboard.sort((player1, player2) => player1.time - player2.time)

 const leaderboardBody = document.querySelector('#leaderboardData')
 leaderboard.forEach((player, index) => {
     const row = document.createElement('tr')
     const rankCell = document.createElement('td')
     rankCell.textContent = index + 1
     const playerCell = document.createElement('td')
     playerCell.textContent = player.username
     const timeCell = document.createElement('td')
     timeCell.textContent = player.time.toFixed(1) + "s"

     row.appendChild(rankCell)
     row.appendChild(playerCell)
     row.appendChild(timeCell)
     leaderboardBody.appendChild(row)
 });