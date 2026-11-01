# 🎮 RIO The Jumper

A browser-based platform game inspired by classic jumping games. Play through **three levels**, collect coins, avoid enemies, and reach the finish line!

Built with **HTML, CSS, and JavaScript** for a school project.

## ✨ Features

- 🏃 Player movement and jumping
- 🪙 Coins to collect
- ❤️ Three hearts (lives)
- 👾 Moving enemies and obstacles
- 🌍 Three levels with different backgrounds
- ⏱️ Completion timer
- 🏆 Leaderboard showing the fastest completion times
- 👤 Registration and login using browser storage
- 🔊 Game sounds and background music

## 🕹️ How to Play

1. Open the game page and click inside the game area.
2. Use the **←** and **→** arrow keys to move.
3. Use the **↑** arrow key to jump.
4. Collect **all coins** in the level.
5. Reach the finish line to move to the next level.
6. Complete level 3 to save your time on the leaderboard.

**Other controls:** Press **R** to restart after winning or losing.

> **Note:** Keys **2** and **3** are level-skip shortcuts included for testing.

## 🚀 Getting Started

1. Download or clone this repository.
2. Keep the HTML, `css`, `Javascript`, and `images` files/folders together.
3. Open `index.html` in a web browser.
4. Use the navigation bar to register, log in, play, or view the leaderboard.

No installation or extra packages are required for the game itself.

## 📁 Project Structure

```text
RIO-The-Jumper/
├── index.html           # Home page
├── game.html            # Game page
├── leaderboard.html     # Leaderboard page
├── contact.html         # Contact and About page
├── login.html           # Login page
├── signin.html          # Registration page
├── css/
│   └── style.css        # Website styling
├── Javascript/
│   ├── game.js          # Main game logic
│   ├── leaderboard.js   # Shows player times
│   ├── login.js         # Login checks
│   ├── register.js      # Saves new users
│   └── navbar.js        # Login/logout buttons
└── images/              # Website and game images
```

> Folder and file names are shown based on the pages and scripts used in the project. Keep your actual asset folders and filenames as they are.

## 🛠️ Built With

- **HTML5** — page structure and game canvas
- **CSS3** — styling and layout
- **JavaScript** — movement, collisions, scoring, and leaderboard
- **localStorage** — saved player accounts and leaderboard times
- **sessionStorage** — current logged-in username

## 🏆 Leaderboard

When a player completes the final level, the game saves their time in the browser. The leaderboard sorts players by time, with the **fastest time first**. If a player finishes again with a faster time, their saved result is updated.

**Important:** Data is stored locally in the browser, so it is not shared between different devices or browsers. The login system is a school-project demonstration, not a production-ready authentication system.

## 👨‍💻 Author

**Godwin Kadima**

- GitHub: [@godwink12](https://github.com/godwink12)

## 📌 Project Status

School project — 2026.
