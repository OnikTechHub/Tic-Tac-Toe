import { calculateWinner, getEmptySquares, isBoardFull } from './gameLogic.js';

// Minimax scores each board state so the bot picks optimal moves in Hard mode
function minimax(board, depth, isBotTurn, botMark, playerMark) {
  const result = calculateWinner(board);
  if (result) {
    return result.winner === botMark ? 10 - depth : depth - 10;
  }

  if (isBoardFull(board)) {
    return 0;
  }

  const emptyCells = getEmptySquares(board);

  if (isBotTurn) {
    let bestScore = -Infinity;
    for (const index of emptyCells) {
      board[index] = botMark;
      const score = minimax(board, depth + 1, false, botMark, playerMark);
      board[index] = null;
      bestScore = Math.max(bestScore, score);
    }
    return bestScore;
  }

  let bestScore = Infinity;
  for (const index of emptyCells) {
    board[index] = playerMark;
    const score = minimax(board, depth + 1, true, botMark, playerMark);
    board[index] = null;
    bestScore = Math.min(bestScore, score);
  }
  return bestScore;
}

function getBestMove(squares, botMark) {
  const emptyCells = getEmptySquares(squares);
  if (emptyCells.length === 0) return null;

  // Take center right away if the board is empty
  if (emptyCells.length === 9) return 4;

  const playerMark = botMark === 'X' ? 'O' : 'X';
  const tempBoard = [...squares];
  let bestScore = -Infinity;
  let bestMoves = [];

  for (const index of emptyCells) {
    tempBoard[index] = botMark;
    const score = minimax(tempBoard, 0, false, botMark, playerMark);
    tempBoard[index] = null;

    if (score > bestScore) {
      bestScore = score;
      bestMoves = [index];
    } else if (score === bestScore) {
      bestMoves.push(index);
    }
  }

  // Pick randomly among tied best moves so games feel less repetitive
  return bestMoves[Math.floor(Math.random() * bestMoves.length)];
}

export function getBotMove(squares, botMark = 'O', difficulty = 'hard') {
  const emptyCells = getEmptySquares(squares);
  if (emptyCells.length === 0) return null;

  if (difficulty === 'easy') {
    return emptyCells[Math.floor(Math.random() * emptyCells.length)];
  }

  return getBestMove(squares, botMark);
}
