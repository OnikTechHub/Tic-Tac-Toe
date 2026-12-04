import { useState } from 'react';
import { Bot, Users, Play, Sparkles } from 'lucide-react';

function GameSetup({ initialSettings, onStart }) {
  const [mode, setMode] = useState(initialSettings.mode || 'friend');
  const [difficulty, setDifficulty] = useState(initialSettings.difficulty || 'hard');
  const [playerX, setPlayerX] = useState(initialSettings.playerX || '');
  const [playerO, setPlayerO] = useState(
    initialSettings.mode === 'ai' ? 'AI Bot' : initialSettings.playerO || ''
  );

  function handleModeSelect(selectedMode) {
    setMode(selectedMode);
    if (selectedMode === 'ai') {
      setPlayerO('AI Bot');
    } else if (playerO === 'AI Bot') {
      setPlayerO('');
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    onStart({
      mode,
      difficulty,
      playerX: playerX.trim() || 'Player 1',
      playerO: mode === 'ai' ? 'AI Bot' : playerO.trim() || 'Player 2',
    });
  }

  return (
    <section className="setup-card">
      <div className="setup-header">
        <h2 className="setup-title">New Match Setup</h2>
        <p className="setup-subtitle">
          Choose a game mode and customize player names before starting.
        </p>
      </div>

      <form className="setup-form" onSubmit={handleSubmit}>
        <div className="setup-field">
          <span className="field-label">Game Mode</span>
          <div className="mode-grid">
            <button
              type="button"
              className={`mode-option ${mode === 'friend' ? 'is-selected' : ''}`}
              onClick={() => handleModeSelect('friend')}
            >
              <span className="mode-icon">
                <Users size={20} strokeWidth={2} />
              </span>
              <span className="mode-text">
                <span className="mode-name">Play with Friend</span>
                <span className="mode-desc">2-player local match</span>
              </span>
            </button>

            <button
              type="button"
              className={`mode-option ${mode === 'ai' ? 'is-selected' : ''}`}
              onClick={() => handleModeSelect('ai')}
            >
              <span className="mode-icon">
                <Bot size={20} strokeWidth={2} />
              </span>
              <span className="mode-text">
                <span className="mode-name">Play vs AI Bot</span>
                <span className="mode-desc">Single-player challenge</span>
              </span>
            </button>
          </div>
        </div>

        {mode === 'ai' && (
          <div className="setup-field">
            <span className="field-label">AI Difficulty</span>
            <div className="difficulty-grid">
              <button
                type="button"
                className={`difficulty-option ${difficulty === 'easy' ? 'is-selected' : ''}`}
                onClick={() => setDifficulty('easy')}
              >
                <span className="difficulty-name">Easy</span>
                <span className="difficulty-desc">Casual random moves</span>
              </button>

              <button
                type="button"
                className={`difficulty-option ${difficulty === 'hard' ? 'is-selected' : ''}`}
                onClick={() => setDifficulty('hard')}
              >
                <span className="difficulty-name">
                  Hard <Sparkles size={13} className="inline-icon" />
                </span>
                <span className="difficulty-desc">Unbeatable strategy</span>
              </button>
            </div>
          </div>
        )}

        <div className="names-grid">
          <div className="setup-field">
            <label htmlFor="player-x-name" className="field-label">
              <span className="mark-pill mark-x">X</span>
              Player X Name
            </label>
            <input
              id="player-x-name"
              type="text"
              maxLength={24}
              value={playerX}
              onChange={(e) => setPlayerX(e.target.value)}
              placeholder="Player 1"
              className="text-input"
              autoComplete="off"
            />
          </div>

          <div className="setup-field">
            <label htmlFor="player-o-name" className="field-label">
              <span className="mark-pill mark-o">O</span>
              Player O Name
            </label>
            <input
              id="player-o-name"
              type="text"
              maxLength={24}
              value={mode === 'ai' ? 'AI Bot' : playerO}
              onChange={(e) => setPlayerO(e.target.value)}
              placeholder={mode === 'ai' ? 'AI Bot' : 'Player 2'}
              disabled={mode === 'ai'}
              className={`text-input ${mode === 'ai' ? 'is-locked' : ''}`}
              autoComplete="off"
            />
          </div>
        </div>

        <button type="submit" className="btn btn-primary btn-start">
          <Play size={17} strokeWidth={2.2} />
          Start Match
        </button>
      </form>
    </section>
  );
}

export default GameSetup;
