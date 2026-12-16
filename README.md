# 🐍 iBasterisk Snake Edition

[![Slovenčina](images/sk.png)](README.md) | [![English](images/en.png)](README_EN.md)

Retro arkádová hra Snake zo série
**iBasterisk Arcade Collection**.

Hra používa HTML5 Canvas, JavaScript, CSS
a webový server Nginx v Docker kontajneri.

**[HTTP · 3100](http://127.0.0.1:3100)** · [`source/index.html`](source/index.html) · [`docker-compose.yml`](docker-compose.yml)

Zadajte meno a potvrďte ho klávesom Enter. Šípkami alebo WASD ovládajte hada. Rebríček zostáva v prehliadači hráča.

![🐍 iBasterisk Snake Edition](images/preview.jpg)

## 🎮 Funkcie

- Neónová retro grafika
- Slovenský a anglický jazyk (SK/EN)
- Zadávanie mena hráča
- Automatický Highscore TOP 10
- Ukladanie rekordov do localStorage
- Zvyšovanie rýchlosti podľa skóre
- Pauza a nová hra
- Klávesnica, WASD a dotykové ovládanie
- Vlastná PNG favicon
- Docker Compose

## 🕹️ Ovládanie

| Kláves | Funkcia |
|---|---|
| Šípky | Pohyb |
| W, A, S, D | Pohyb |
| Medzerník | Pauza / pokračovanie |
| Enter | Potvrdenie mena |
| Dotykové tlačidlá | Pohyb na mobile |

Za každé jedlo získava hráč 10 bodov.

## 🏆 Highscore TOP 10

Pred začiatkom hry zadá hráč svoje meno.

Najlepší výsledok sa automaticky uloží do
localStorage prehliadača.

Rebríček uchováva desať najlepších hráčov.

Rekordy sú lokálne pre konkrétny prehliadač.
Medzi zariadeniami sa nesynchronizujú.

## 🐳 Docker inštalácia

### Klonovanie

    git clone https://github.com/ibasterisk/snake.git
    cd snake


### Konfigurácia

    cp .env.example .env

Predvolené nastavenie:

    SNAKE_BIND_IP=127.0.0.1

Pre Tailscale je možné použiť IP adresu servera:

    SNAKE_BIND_IP=100.71.59.33

### Spustenie

    sudo docker compose up -d --build

### Kontrola

    sudo docker compose ps

### Aktualizácia

    git pull --ff-only origin main
    sudo docker compose up -d --build

### Zastavenie

    sudo docker compose down

Port hry: **3100/TCP**.

## 🔐 Bezpečnosť

Súbor .env nie je súčasťou Git repozitára.
Hra nepotrebuje databázu ani externé API.

Pri predvolenom nastavení je dostupná iba
na lokálnej adrese 127.0.0.1.

## 🇬🇧 English documentation

[README_EN.md](README_EN.md)

---

Made with ❤️ by iBasterisk
