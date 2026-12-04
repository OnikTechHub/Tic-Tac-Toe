# Tic-Tac-Toe

A clean, minimalist light-mode Tic-Tac-Toe web application built with React and Vite. Supports both local 2-player matches and single-player matches against an AI Bot with Easy and Hard (Minimax) difficulty levels.

## Features

- **Two Game Modes**:
  - **Play with Friend**: Local 2-player match (`X` vs `O`).
  - **Play vs AI Bot**: Single-player mode with **Easy** (casual) and **Hard** (unbeatable Minimax) difficulty options.
- **Custom Player Names & Live Scoreboard**:
  - Enter custom names before starting (with defaults `Player 1` / `Player 2`, and automatic `AI Bot` naming in AI mode).
  - Tracks wins for each player and total draws across rounds.
- **Winner Highlight & Toast Notifications**:
  - Highlights the 3 winning squares on the board.
  - Displays match outcome notifications using `react-hot-toast`.
- **Turn Indicator & Move History (Time Travel)**:
  - Shows whose turn it is using the player's name and symbol.
  - Jump back to any previous move in the match history and toggle move sorting order.
- **Round Controls**:
  - **Play Again** starts a fresh board while keeping current scores.
  - **Reset Game** resets scores and returns to the setup screen.

## Tech Stack

- **React 19** + **Vite**
- **react-hot-toast** for notifications
- **lucide-react** for minimalist UI icons
- **CSS3** (custom light-mode design system)

## Project Structure

```text
src/
├── components/
│   ├── Board.jsx          # 3x3 grid layout
│   ├── GameSetup.jsx      # Mode, difficulty, and player name setup
│   ├── MoveHistory.jsx    # Time-travel move list
│   ├── Scoreboard.jsx     # Player wins and draws counter
│   ├── Square.jsx         # Individual board cell with SVG marks
│   └── TurnIndicator.jsx  # Current turn & match status banner
├── utils/
│   ├── aiBot.js           # Easy and Hard (Minimax) AI move selection
│   └── gameLogic.js       # Win detection, draw check, and coordinates
├── App.jsx                # Main game state and round lifecycle
├── App.css                # Component and layout styles
├── index.css              # Design tokens and base styles
└── main.jsx               # App entry point
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run linter
npm run lint

# Build for production
npm run build
```
