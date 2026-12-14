# 🐍 iBasterisk Snake Edition

[![Slovenčina](images/sk.png)](README.md) | [![English](images/en.png)](README_EN.md)

A retro Snake game from the
**iBasterisk Arcade Collection**.

Built with HTML5 Canvas, JavaScript, CSS
and Nginx running in a Docker container.

**[HTTP · 3100](http://127.0.0.1:3100)** · [`source/index.html`](source/index.html) · [`docker-compose.yml`](docker-compose.yml)

Enter your name and press Enter. Use the arrow keys or WASD to steer. Scores stay in the player’s browser.

![🐍 iBasterisk Snake Edition](images/preview.jpg)

## 🎮 Features

- Retro neon graphics
- Slovak and English languages (SK/EN)
- Player name entry
- Automatic TOP 10 highscores
- Browser localStorage score persistence
- Increasing game speed
- Pause and restart
- Keyboard, WASD and touch controls
- Custom PNG favicon
- Docker Compose deployment

## 🕹️ Controls

| Key | Action |
|---|---|
| Arrow keys | Move |
| W, A, S, D | Move |
| Space | Pause / resume |
| Enter | Confirm player name |
| Touch buttons | Mobile controls |

Each food item awards 10 points.

## 🏆 TOP 10 Highscores

Players enter their names before starting.

Their best scores are saved automatically
in the browser's localStorage.

The leaderboard stores the top ten players.

Scores are local to each browser profile
and are not synchronized between devices.

## 🐳 Docker Installation

### Clone the repository

    git clone https://github.com/ibasterisk/snake.git
    cd snake


### Configuration

    cp .env.example .env

Default configuration:

    SNAKE_BIND_IP=127.0.0.1

For Tailscale access, use the server's IP:

    SNAKE_BIND_IP=100.71.59.33

### Start

    sudo docker compose up -d --build

### Check

    sudo docker compose ps

### Update

    git pull --ff-only origin main
    sudo docker compose up -d --build

### Stop

    sudo docker compose down

Application port: **3100/TCP**.

## 🔐 Security

The .env file is excluded from Git.
No database or external API is required.

By default, the game is bound to
127.0.0.1 and is not publicly accessible.

## 🇸🇰 Slovenská dokumentácia

[README.md](README.md)

---

Made with ❤️ by iBasterisk
