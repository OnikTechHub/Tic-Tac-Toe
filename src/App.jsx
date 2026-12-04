import { useCallback, useEffect, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { Bot, RotateCcw, RefreshCw, Users } from 'lucide-react';
import GameSetup from './components/GameSetup';
import Scoreboard from './components/Scoreboard';
import TurnIndicator from './components/TurnIndicator';
import Board from './components/Board';
import MoveHistory from './components/MoveHistory';
import { calculateWinner, isBoardFull } from './utils/gameLogic';
import { getBotMove } from './utils/aiBot';
import './App.css';

function createInitialHistory() {
  return [{ squares: Array(9).fill(null), moveIndex: null, player: null }];
}

function App() {
  const [settings, setSettings] = useState({
    mode: 'friend',
    difficulty: 'hard',
    playerX: '',
    playerO: '',
  });
  const [gameStarted, setGameStarted] = useState(false);

  const [history, setHistory] = useState(createInitialHistory);
  const [currentStep, setCurrentStep] = useState(0);
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });
  const [roundScored, setRoundScored] = useState(false);

  const playerXName = settings.playerX || 'Player 1';
  const playerOName = settings.playerO || 'Player 2';
  const players = { X: playerXName, O: playerOName };

  const currentEntry = history[currentStep];
  const currentSquares = currentEntry.squares;
  const turn = currentStep % 2 === 0 ? 'X' : 'O';

  const winInfo = calculateWinner(currentSquares);
  const winner = winInfo ? winInfo.winner : null;
  const winningLine = winInfo ? winInfo.line : null;
  const isDraw = !winner && isBoardFull(currentSquares);

  const isViewingHistory = currentStep < history.length - 1;
  const isBotTurn =
    gameStarted &&
    settings.mode === 'ai' &&
    turn === 'O' &&
    !winner &&
    !isDraw &&
    !isViewingHistory;

  const playMove = useCallback(
    (squareIndex) => {
      if (currentSquares[squareIndex] !== null || winner) {
        return;
      }

      const updatedSquares = [...currentSquares];
      updatedSquares[squareIndex] = turn;

      const updatedHistory = [
        ...history.slice(0, currentStep + 1),
        {
          squares: updatedSquares,
          moveIndex: squareIndex,
          player: turn,
        },
      ];

      setHistory(updatedHistory);
      setCurrentStep(updatedHistory.length - 1);

      const nextWin = calculateWinner(updatedSquares);
      const nextDraw = !nextWin && isBoardFull(updatedSquares);

      // Only update scoreboard and show toast once per round
      if ((nextWin || nextDraw) && !roundScored) {
        setRoundScored(true);

        if (nextWin) {
          const winningMark = nextWin.winner;
          const winnerName = winningMark === 'X' ? playerXName : playerOName;

          setScores((prev) => ({
            ...prev,
            [winningMark]: prev[winningMark] + 1,
          }));

          toast.success(`Congratulations ${winnerName}! You won the match!`, {
            duration: 4500,
          });
        } else {
          setScores((prev) => ({
            ...prev,
            draws: prev.draws + 1,
          }));

          toast('Match ended in a draw! Well played.', {
            icon: '🤝',
            duration: 4000,
          });
        }
      }
    },
    [currentSquares, winner, turn, history, currentStep, roundScored, playerXName, playerOName]
  );

  // Let the AI bot play after a short pause so the human sees their own move first
  useEffect(() => {
    if (!isBotTurn) return;

    const timer = setTimeout(() => {
      const botIndex = getBotMove(currentSquares, 'O', settings.difficulty);
      if (botIndex !== null) {
        playMove(botIndex);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [isBotTurn, currentSquares, settings.difficulty, playMove]);

  function handleStart(newSettings) {
    toast.dismiss();
    setSettings(newSettings);
    setHistory(createInitialHistory());
    setCurrentStep(0);
    setScores({ X: 0, O: 0, draws: 0 });
    setRoundScored(false);
    setGameStarted(true);
  }

  function handleSquareClick(index) {
    if (winner || isDraw || isBotTurn) return;
    if (settings.mode === 'ai' && turn === 'O') return;

    playMove(index);
  }

  function handlePlayAgain() {
    toast.dismiss();
    setHistory(createInitialHistory());
    setCurrentStep(0);
    setRoundScored(false);
  }

  function handleResetGame() {
    toast.dismiss();
    setHistory(createInitialHistory());
    setCurrentStep(0);
    setScores({ X: 0, O: 0, draws: 0 });
    setRoundScored(false);
    setGameStarted(false);
  }

  const boardDisabled =
    Boolean(winner) ||
    isDraw ||
    isBotTurn ||
    (settings.mode === 'ai' && turn === 'O');

  return (
    <div className="app-shell">
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: '#ffffff',
            color: '#0f172a',
            border: '1px solid #e2e8f0',
            borderRadius: '12px',
            boxShadow:
              '0 10px 25px -5px rgba(15, 23, 42, 0.08), 0 4px 10px -2px rgba(15, 23, 42, 0.04)',
            fontSize: '0.9rem',
            fontWeight: 500,
            padding: '12px 16px',
          },
          success: {
            iconTheme: {
              primary: '#059669',
              secondary: '#ffffff',
            },
          },
        }}
      />

      <header className="app-header">
        <div className="brand">
          <div className="brand-logo" aria-hidden="true">
            <span className="brand-x">X</span>
            <span className="brand-o">O</span>
            <span className="brand-o">O</span>
            <span className="brand-x">X</span>
          </div>
          <div>
            <h1 className="brand-title">Tic-Tac-Toe</h1>
            <p className="brand-subtitle">Clean strategy, classic rules</p>
          </div>
        </div>

        {gameStarted && (
          <div className="header-mode-badge">
            {settings.mode === 'ai' ? (
              <>
                <Bot size={15} />
                <span>
                  vs AI Bot &middot;{' '}
                  {settings.difficulty === 'hard' ? 'Hard' : 'Easy'}
                </span>
              </>
            ) : (
              <>
                <Users size={15} />
                <span>Play with Friend</span>
              </>
            )}
          </div>
        )}
      </header>

      {!gameStarted ? (
        <main className="setup-container">
          <GameSetup initialSettings={settings} onStart={handleStart} />
        </main>
      ) : (
        <main className="game-view">
          <Scoreboard
            players={players}
            scores={scores}
            turn={turn}
            winner={winner}
            isDraw={isDraw}
            mode={settings.mode}
            difficulty={settings.difficulty}
          />

          <div className="game-workspace">
            <section className="board-column">
              <TurnIndicator
                players={players}
                turn={turn}
                winner={winner}
                isDraw={isDraw}
                botThinking={isBotTurn}
                isViewingHistory={isViewingHistory}
                currentStep={currentStep}
                onJumpToLatest={() => setCurrentStep(history.length - 1)}
              />

              <Board
                squares={currentSquares}
                winningLine={winningLine}
                lastMoveIndex={currentEntry.moveIndex}
                onSquareClick={handleSquareClick}
                disabled={boardDisabled}
              />

              <div className="board-actions">
                <button
                  type="button"
                  className={`btn ${
                    winner || isDraw ? 'btn-primary' : 'btn-secondary'
                  }`}
                  onClick={handlePlayAgain}
                >
                  <RefreshCw size={16} />
                  Play Again
                </button>

                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={handleResetGame}
                >
                  <RotateCcw size={16} />
                  Reset Game
                </button>
              </div>
            </section>

            <MoveHistory
              history={history}
              currentStep={currentStep}
              players={players}
              onJumpTo={(step) => setCurrentStep(step)}
            />
          </div>
        </main>
      )}
    </div>
  );
}

export default App;
