import Square from './Square';

function Board({ squares, winningLine, lastMoveIndex, onSquareClick, disabled }) {
  return (
    <div className="board-wrapper">
      <div className="board-grid">
        {squares.map((value, i) => {
          const isWinning = winningLine ? winningLine.includes(i) : false;

          return (
            <Square
              key={i}
              index={i}
              value={value}
              isWinning={isWinning}
              isLastMove={lastMoveIndex === i}
              disabled={disabled || value !== null}
              onClick={() => onSquareClick(i)}
            />
          );
        })}
      </div>
    </div>
  );
}

export default Board;
