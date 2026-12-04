import { useState } from 'react';
import { ArrowUpDown, History } from 'lucide-react';
import { getRowCol } from '../utils/gameLogic';

function MoveHistory({ history, currentStep, players, onJumpTo }) {
  const [newestFirst, setNewestFirst] = useState(false);

  const moves = history.map((entry, step) => {
    if (step === 0) {
      return {
        step,
        title: 'Game start',
        subtitle: 'Empty board',
        mark: null,
      };
    }

    const { row, col } = getRowCol(entry.moveIndex);
    return {
      step,
      title: players[entry.player],
      subtitle: `Row ${row}, Col ${col}`,
      mark: entry.player,
    };
  });

  const sortedMoves = newestFirst ? [...moves].reverse() : moves;

  return (
    <aside className="history-panel">
      <div className="history-header">
        <div className="history-title-group">
          <History size={16} strokeWidth={2} className="history-icon" />
          <h3 className="history-title">Move History</h3>
          <span className="history-count">{history.length - 1}</span>
        </div>

        <button
          type="button"
          className="sort-toggle-btn"
          onClick={() => setNewestFirst(!newestFirst)}
          title="Toggle move order"
        >
          <ArrowUpDown size={14} />
          <span>{newestFirst ? 'Newest' : 'Oldest'}</span>
        </button>
      </div>

      <ol className="history-list">
        {sortedMoves.map((item) => {
          const isCurrent = item.step === currentStep;

          return (
            <li key={item.step} className="history-item">
              <button
                type="button"
                className={`history-btn ${isCurrent ? 'is-current' : ''}`}
                onClick={() => onJumpTo(item.step)}
              >
                <span className="history-step-num">#{item.step}</span>
                {item.mark ? (
                  <span className={`mark-pill mark-sm mark-${item.mark.toLowerCase()}`}>
                    {item.mark}
                  </span>
                ) : (
                  <span className="mark-pill mark-sm mark-neutral">0</span>
                )}
                <span className="history-text">
                  <span className="history-player">{item.title}</span>
                  <span className="history-coords">{item.subtitle}</span>
                </span>
                {isCurrent && <span className="current-badge">Current</span>}
              </button>
            </li>
          );
        })}
      </ol>
    </aside>
  );
}

export default MoveHistory;
