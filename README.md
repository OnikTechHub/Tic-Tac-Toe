# Tic-Tac-Toe

A clean, responsive Tic-Tac-Toe web application built with **React** and **Vite**, designed with a minimalist light-mode interface (`#F8FAFC` / `#FFFFFF`). The project supports both local 2-player matches and single-player gameplay against an AI Bot with **Easy** and **Hard (Minimax)** difficulty levels.

---

## Features

- **Two Game Modes**
  - **Play with Friend:** Local 2-player mode (`X` vs `O`).
  - **Play vs AI Bot:** Single-player mode against an AI opponent with **Easy** (casual random moves) and **Hard** (unbeatable Minimax algorithm) difficulty options.
- **Custom Player Setup & Live Scoreboard**
  - Customize names for Player `X` and Player `O` before starting (defaults to `Player 1` and `Player 2` if left blank, and automatically locks Player `O` to `AI Bot` in AI mode).
  - Live scoreboard displaying each player's name, mark (`X` / `O`), total wins, and draws across rounds.
- **Winner Highlight & Toast Notifications**
  - Highlights the 3 winning squares clearly on the board when a match is won.
  - Triggers clean toast notifications using `react-hot-toast` to announce the winner by name or declare a draw.
- **Turn Indicator & Move History (Time Travel)**
  - Displays the active player's name and symbol on every turn, including a thinking state during AI moves.
  - Tracks full move history with `Row` and `Col` coordinates, allowing players to jump to any previous move and toggle between oldest-first or newest-first ordering.
- **Round Controls & Responsive Design**
  - **Play Again** starts a new round while preserving the current scoreboard.
  - **Reset Game** clears the board and scores and returns to the setup screen to change mode, difficulty, or player names.
  - Responsive layout tailored for desktop, tablet, and mobile screens.

---

## Tech Stack

| Category | Technology |
| --- | --- |
| **UI Library** | React 19 |
| **Build Tool** | Vite 8 |
| **Notifications** | `react-hot-toast` |
| **Icons** | `lucide-react` |
| **Styling** | Custom CSS3 (Light-mode design system) |
| **Linter** | Oxlint |

---

## Project Structure

```text
Tic-Tac-Toe/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── Board.jsx           # 3x3 game grid
│   │   ├── GameSetup.jsx       # Mode, AI difficulty, and player name setup
│   │   ├── MoveHistory.jsx     # Time-travel move history panel
│   │   ├── Scoreboard.jsx      # Player wins and draws scoreboard
│   │   ├── Square.jsx          # Individual board cell with SVG X/O marks
│   │   └── TurnIndicator.jsx   # Active turn, bot status, and match outcome
│   ├── utils/
│   │   ├── aiBot.js            # Easy and Hard (Minimax) AI move logic
│   │   └── gameLogic.js        # Winner detection, draw check, and coordinates
│   ├── App.css                 # Component and responsive layout styles
│   ├── App.jsx                 # Application state and game lifecycle
│   ├── index.css               # Global theme tokens and base styles
│   └── main.jsx                # React root entry point
├── .oxlintrc.json
├── index.html
├── LICENSE
├── package.json
└── vite.config.js
```

---

## Installation & Running Locally

Follow these steps to set up and run the project on your local machine.

### 1. Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- **npm** (comes bundled with Node.js)
- [Git](https://git-scm.com/)

### 2. Clone the Repository

```bash
git clone https://github.com/OnikTechHub/Tic-Tac-Toe.git
cd Tic-Tac-Toe
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Once the server starts, open the local URL printed in your terminal (typically `http://localhost:5173`) in your browser.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server with hot reload |
| `npm run build` | Bundles the application for production into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs `oxlint` across the project to check for code issues |

---

## How to Play

1. Choose **Play with Friend** or **Play vs AI Bot** (and select **Easy** or **Hard** difficulty if playing against the bot).
2. Optionally enter custom player names and click **Start Match**.
3. Click any empty square to place your mark (`X` always goes first).
4. Use the **Move History** panel at any time to inspect earlier board states, or click **Play Again** / **Reset Game** to start a new round or reconfigure the match.

---

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## Author

**Onik Das**  
GitHub: [@OnikTechHub](https://github.com/OnikTechHub)
