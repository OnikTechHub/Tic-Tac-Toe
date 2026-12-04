function Scoreboard({ players, scores, turn, winner, isDraw, mode, difficulty }) {
  const xActive = !winner && !isDraw && turn === 'X';
  const oActive = !winner && !isDraw && turn === 'O';

  return (
    <section className="scoreboard">
      <div
        className={`score-card score-x ${xActive ? 'is-active' : ''} ${
          winner === 'X' ? 'is-winner' : ''
        }`}
      >
        <div className="score-header">
          <span className="mark-pill mark-x">X</span>
          <span className="score-player-name" title={players.X}>
            {players.X}
          </span>
        </div>
        <div className="score-value">{scores.X}</div>
        <div className="score-caption">{scores.X === 1 ? 'Win' : 'Wins'}</div>
      </div>

      <div className={`score-card score-draws ${isDraw ? 'is-draw-active' : ''}`}>
        <div className="score-header">
          <span className="score-draws-label">Draws</span>
        </div>
        <div className="score-value">{scores.draws}</div>
        <div className="score-caption">Tied</div>
      </div>

      <div
        className={`score-card score-o ${oActive ? 'is-active' : ''} ${
          winner === 'O' ? 'is-winner' : ''
        }`}
      >
        <div className="score-header">
          <span className="mark-pill mark-o">O</span>
          <span className="score-player-name" title={players.O}>
            {players.O}
          </span>
          {mode === 'ai' && (
            <span className="difficulty-badge">
              {difficulty === 'hard' ? 'Hard' : 'Easy'}
            </span>
          )}
        </div>
        <div className="score-value">{scores.O}</div>
        <div className="score-caption">{scores.O === 1 ? 'Win' : 'Wins'}</div>
      </div>
    </section>
  );
}

export default Scoreboard;
