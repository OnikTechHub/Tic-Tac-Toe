function Square({ value, index, onClick, isWinning, isLastMove, disabled }) {
  const row = Math.floor(index / 3) + 1;
  const col = (index % 3) + 1;

  let squareClass = 'board-square';
  if (value === 'X') squareClass += ' square-x';
  if (value === 'O') squareClass += ' square-o';
  if (isWinning) squareClass += ' is-winning';
  if (isLastMove && !isWinning) squareClass += ' is-last-move';

  return (
    <button
      type="button"
      className={squareClass}
      onClick={onClick}
      disabled={disabled}
      aria-label={`Row ${row}, Column ${col}, ${value || 'empty'}`}
    >
      {value === 'X' && (
        <svg className="mark-svg" viewBox="0 0 64 64" fill="none">
          <path
            d="M16 16L48 48M48 16L16 48"
            stroke="currentColor"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
        </svg>
      )}
      {value === 'O' && (
        <svg className="mark-svg" viewBox="0 0 64 64" fill="none">
          <circle
            cx="32"
            cy="32"
            r="17"
            stroke="currentColor"
            strokeWidth="6.5"
          />
        </svg>
      )}
    </button>
  );
}

export default Square;
