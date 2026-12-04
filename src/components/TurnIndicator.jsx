import { Trophy, Handshake, History } from 'lucide-react';

function TurnIndicator({
  players,
  turn,
  winner,
  isDraw,
  botThinking,
  isViewingHistory,
  currentStep,
  onJumpToLatest,
}) {
  const activeName = players[turn];

  return (
    <div className="turn-bar">
      {winner ? (
        <div className="status-pill status-win">
          <Trophy size={16} strokeWidth={2.2} />
          <span>
            Winner: <strong>{players[winner]}</strong> ({winner})
          </span>
        </div>
      ) : isDraw ? (
        <div className="status-pill status-draw">
          <Handshake size={16} strokeWidth={2.2} />
          <span>Match ended in a draw</span>
        </div>
      ) : (
        <div className="status-pill status-turn">
          <span className={`mark-pill mark-${turn.toLowerCase()}`}>{turn}</span>
          <span>
            {botThinking ? (
              <>
                <strong>{activeName}</strong> is thinking...
              </>
            ) : (
              <>
                <strong>{activeName}&rsquo;s</strong> turn
              </>
            )}
          </span>
        </div>
      )}

      {isViewingHistory && (
        <button
          type="button"
          className="history-return-pill"
          onClick={onJumpToLatest}
        >
          <History size={13} />
          <span>Move #{currentStep} &middot; Latest</span>
        </button>
      )}
    </div>
  );
}

export default TurnIndicator;
