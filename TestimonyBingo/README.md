# Testimony Bingo

A Progressive Web App (PWA) for playing bingo with testimony sayings.

## Features

- 5x5 bingo grid with FREE center space
- Random card generation from 35 testimony sayings
- Win detection (horizontal, vertical, diagonal)
- Confetti celebration on win
- Share results with emoji grid (Wordle-style)
- PWA support (installable, works offline)
- Mobile-first responsive design

## Development

### Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## Docker

### Build and Run with Docker Compose

```bash
docker-compose up --build
```

Visit `http://localhost:3000`

### Build Docker Image Manually

```bash
docker build -t testimony-bingo .
docker run -p 3000:80 testimony-bingo
```

## Tech Stack

- **Frontend**: React + TypeScript
- **Build Tool**: Vite
- **Routing**: React Router
- **PWA**: vite-plugin-pwa
- **Animations**: canvas-confetti
- **Deployment**: Docker + nginx

## Project Structure

```
src/
├── components/
│   ├── BingoCard.tsx      # Main bingo grid component
│   └── WinModal.tsx        # Win celebration modal
├── pages/
│   ├── Home.tsx            # Landing page
│   └── Game.tsx            # Game page
├── data/
│   └── sayings.ts          # Testimony sayings data
├── utils/
│   └── gameLogic.ts        # Win detection & share logic
├── App.tsx                 # Main app with routing
└── main.tsx                # App entry point
```

## How to Play

1. Click "Let's Play" on the home screen
2. A random 5x5 bingo card is generated
3. Click tiles to mark them as you hear the sayings
4. Get 5 in a row (horizontal, vertical, or diagonal) to win
5. Celebrate with confetti and share your results!

## Future Enhancements

See PROJECT_REFERENCE.md for planned features and improvements.
