<div align="center">

# Tic-Tac-Toe

**A clean, minimalist light-mode Tic-Tac-Toe web application built with React and Vite.**  
Play locally with a friend or challenge an AI Bot featuring Easy and unbeatable Hard (Minimax) modes.

![React](https://img.shields.io/badge/React-19-2563EB?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-059669?style=flat-square)

[Features](#features) · [Tech Stack](#tech-stack) · [Installation](#installation--local-setup-a-to-z-guide) · [Deployment](#deployment-vercel) · [Project Structure](#project-structure)

</div>

---

## Overview

This project is a responsive Tic-Tac-Toe application focused on clean UI/UX, modular React architecture, and solid game state management. It uses a crisp `#F8FAFC` / `#FFFFFF` light-mode design system with distinct visual styling for **X** and **O**, live score tracking, toast notifications, and full time-travel move history.

---

## Features

- **Two Game Modes**
  - **Play with Friend:** Local 2-player mode (`Player X` vs `Player O`).
  - **Play vs AI Bot:** Single-player mode against an AI opponent with **Easy** and **Hard** difficulty options.
- **Custom Player Setup**
  - Enter custom player names before starting a match (defaults to `Player 1` and `Player 2` if left empty).
  - Automatically assigns and locks the second player as `AI Bot` when AI mode is selected.
- **Live Scoreboard & Round Controls**
  - Tracks total wins for `X`, wins for `O`, and `Draws` across rounds.
  - **Play Again** starts a new round while keeping existing scores.
  - **Reset Game** clears the board and scoreboard and returns to the setup screen.
- **Winner Highlight & Toast Notifications**
  - Highlights the 3 winning squares in emerald when a player wins.
  - Shows match result toast notifications via `react-hot-toast` (`Congratulations [Winner Name]! You won the match!` or a draw notification).
- **Turn Indicator & Move History (Time Travel)**
  - Displays the active player's name and mark on every turn (plus a thinking indicator for the AI Bot).
  - Records every move with `Row` and `Col` coordinates so players can jump back to inspect any board state and toggle chronological sorting (`Oldest` / `Newest`).
- **Responsive Minimalist UI**
  - Clean two-column workspace on desktop and stacked layout on mobile and tablet screens.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Frontend** | React 19 |
| **Bundler & Dev Server** | Vite 8 |
| **Notifications** | `react-hot-toast` |
| **Icons** | `lucide-react` |
| **Styling** | Custom CSS3 (`#F8FAFC` / `#FFFFFF` light-mode tokens) |
| **Code Quality** | Oxlint |
| **Deployment** | Vercel (`vercel.json`) |

---

## How the AI Bot Works

The AI move selection lives in `src/utils/aiBot.js`:

- **Easy Mode:** Selects a random available empty square, making it casual and beatable.
- **Hard Mode:** Uses the **Minimax** algorithm with depth-weighted scoring (`10 - depth` for bot wins, `depth - 10` for player wins, `0` for draws). When multiple moves share the optimal score, one is chosen at random so matches stay varied while remaining unbeatable.

---

## Installation & Local Setup (A-to-Z Guide)

Follow these step-by-step instructions to clone this project from GitHub and run it on your local machine.

### Step 1: Install Prerequisites

Make sure the following tools are installed on your computer before starting:

1. **[Node.js](https://nodejs.org/)** (v18 or higher recommended — includes **npm** automatically)
2. **[Git](https://git-scm.com/downloads)** (required to clone the repository from GitHub)

Open your terminal (Command Prompt, PowerShell, or Git Bash on Windows / Terminal on macOS & Linux) and verify both are installed:

```bash
node -v
npm -v
git --version
```

If each command prints a version number, you are ready to proceed.

---

### Step 2: Choose Where to Save the Project

Navigate to the folder where you want to store the project (for example, `Desktop` or `Documents`):

```bash
cd Desktop
```

---

### Step 3: Clone the Repository from GitHub

You can download the project using **Git** (recommended) or as a **ZIP archive**:

#### Option A: Clone with Git (Recommended)

Using HTTPS:

```bash
git clone https://github.com/OnikTechHub/Tic-Tac-Toe.git
```

*(Or using SSH, if you have SSH keys configured on GitHub:)*

```bash
git clone git@github.com:OnikTechHub/Tic-Tac-Toe.git
```

#### Option B: Download ZIP (Without Git)

1. Go to the GitHub repository page: `https://github.com/OnikTechHub/Tic-Tac-Toe`
2. Click the green **`<> Code`** button and select **Download ZIP**.
3. Extract the downloaded `.zip` file and open a terminal inside the extracted `Tic-Tac-Toe` folder.

---

### Step 4: Enter the Project Folder

Move into the cloned project directory:

```bash
cd Tic-Tac-Toe
```

*(Optional)* If you use VS Code, you can open the project directly with:

```bash
code .
```

---

### Step 5: Install Project Dependencies

Install all required packages (`react`, `react-dom`, `react-hot-toast`, `lucide-react`, `vite`, etc.) listed in `package.json`:

```bash
npm install
```

Wait until `npm install` finishes creating the `node_modules/` folder.

---

### Step 6: Start the Development Server

Run the local development server:

```bash
npm run dev
```

Vite will start the server and display output similar to:

```text
  VITE v8.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

Open **`http://localhost:5173/`** in your browser (or `Ctrl + Click` the link in the terminal) to launch and play the app.

> To stop the development server at any time, press **`Ctrl + C`** in the terminal.

---

### Step 7: Lint & Build for Production (Optional)

To verify code quality and test the production bundle locally:

```bash
# Run Oxlint checks
npm run lint

# Create the production build in dist/
npm run build

# Preview the production build locally
npm run preview
```

---

### Troubleshooting

- **`git` or `npm` is not recognized:** Make sure Git and Node.js are installed, then close and reopen your terminal so system `PATH` changes take effect.
- **Port `5173` is already in use:** Vite automatically switches to the next available port (such as `5174`), or you can specify one manually with `npm run dev -- --port 3000`.
- **Clean reinstall if packages fail:** Delete the `node_modules` folder and run `npm install` again.

---

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Runs the app in development mode with hot module replacement |
| `npm run build` | Creates an optimized production build in the `dist/` folder |
| `npm run preview` | Serves the `dist/` production build locally for verification |
| `npm run lint` | Runs `oxlint` to check for syntax and React hook issues |

---

## Deployment (Vercel)

This repository includes a pre-configured `vercel.json` file for seamless deployment on Vercel.

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. Push your latest commits to GitHub.
2. Go to [vercel.com](https://vercel.com/) and sign in with GitHub.
3. Click **Add New → Project** and import the `Tic-Tac-Toe` repository.
4. Vercel automatically detects Vite via `vercel.json` (`buildCommand: npm run build`, `outputDirectory: dist`).
5. Click **Deploy**.

### Option 2: Deploy via Vercel CLI

```bash
npm install -g vercel
vercel
```

Follow the interactive prompts to deploy, or run `vercel --prod` to publish directly to production.

---

## Project Structure

```text
Tic-Tac-Toe/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── Board.jsx           # 3x3 game board grid
│   │   ├── GameSetup.jsx       # Mode, difficulty, and player name setup form
│   │   ├── MoveHistory.jsx     # Time-travel move history list and sort toggle
│   │   ├── Scoreboard.jsx      # Player wins and draws scoreboard
│   │   ├── Square.jsx          # Board square button with SVG X/O marks
│   │   └── TurnIndicator.jsx   # Turn status, AI thinking, and match outcome banner
│   ├── utils/
│   │   ├── aiBot.js            # Easy (random) & Hard (Minimax) AI logic
│   │   └── gameLogic.js        # Winner detection, draw check, and Row/Col helpers
│   ├── App.css                 # Layout, board, scoreboard, and responsive styles
│   ├── App.jsx                 # Main game state, turn flow, and toast triggers
│   ├── index.css               # Light-mode CSS variables and base reset
│   └── main.jsx                # React application entry point
├── .oxlintrc.json              # Oxlint configuration
├── index.html                  # HTML entry template
├── LICENSE                     # MIT License
├── package.json                # Dependencies and npm scripts
├── vercel.json                 # Vercel SPA & build configuration
└── vite.config.js              # Vite configuration
```

---

## License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for full details.

## Author

**Onik Das**  
GitHub: [@OnikTechHub](https://github.com/OnikTechHub)
