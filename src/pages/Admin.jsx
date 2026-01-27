import { useState, useEffect } from 'react'
import { useGame } from '../context/GameContext'
import { isAIConfigured, setApiKey, testAPIConnection } from '../services/aiService'
import SoundManager from '../services/soundManager'

export default function Admin() {
  const { state } = useGame()
  const [currentRound, setCurrentRound] = useState(0)
  const [isLive, setIsLive] = useState(false)

  // AI Configuration
  const [showApiSetup, setShowApiSetup] = useState(false)
  const [apiKeyInput, setApiKeyInput] = useState('')
  const [apiStatus, setApiStatus] = useState('unchecked')
  const [aiEnabled, setAiEnabled] = useState(false)

  useEffect(() => {
    setAiEnabled(isAIConfigured())
  }, [])

  const rounds = [
    { id: 1, name: 'Uncanny Gauntlet', emoji: '🎯', status: 'ready', participants: 150 },
    { id: 2, name: 'Dead Internet', emoji: '🌐', status: 'waiting', participants: 75 },
    { id: 3, name: 'Turing Poker', emoji: '🃏', status: 'waiting', participants: 6 },
  ]

  const handleStartEvent = () => {
    setIsLive(!isLive)
    SoundManager.play(isLive ? 'wrong' : 'suspense')
  }

  const handleForceNext = () => {
    if (currentRound < 2) {
      setCurrentRound(currentRound + 1)
      SoundManager.play('cardFlip')
    }
  }

  const handleSaveApiKey = async () => {
    if (!apiKeyInput.trim()) return

    setApiStatus('checking')
    setApiKey(apiKeyInput.trim())

    const success = await testAPIConnection()

    if (success) {
      setApiStatus('success')
      setAiEnabled(true)
      SoundManager.play('correct')
      setTimeout(() => setShowApiSetup(false), 1500)
    } else {
      setApiStatus('error')
      SoundManager.play('wrong')
    }
  }

  return (
    <div className="admin-page">
      {/* Background */}
      <div className="admin-bg">
        <div className="grid-pattern" />
      </div>

      <header className="admin-header">
        <div className="header-left">
          <h1>🎛️ EVENT CONTROL</h1>
          <span className="subtitle">PROTOCOL: IDENTITY</span>
        </div>
        <div className={`live-indicator ${isLive ? 'active' : ''}`}>
          <span className="dot" />
          <span className="status">{isLive ? 'LIVE' : 'STANDBY'}</span>
        </div>
      </header>

      <div className="admin-content">
        {/* AI Status Panel */}
        <section className={`ai-panel glass ${aiEnabled ? 'active' : 'warning'}`}>
          <div className="panel-header">
            <div className="ai-status">
              <span className="ai-icon">{aiEnabled ? '🤖' : '⚠️'}</span>
              <div className="ai-info">
                <strong>{aiEnabled ? 'AI SYSTEM ONLINE' : 'AI NOT CONFIGURED'}</strong>
                <span className="ai-detail">{aiEnabled ? 'GPT-4o connected • Saboteur + Clone active' : 'Using fallback responses'}</span>
              </div>
            </div>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => setShowApiSetup(!showApiSetup)}
            >
              {aiEnabled ? '⚙️ Reconfigure' : '🔑 Setup API'}
            </button>
          </div>

          {showApiSetup && (
            <div className="api-setup">
              <p className="setup-hint">
                Enter your OpenAI API key to enable real AI responses.
              </p>

              <div className="input-row">
                <input
                  type="password"
                  value={apiKeyInput}
                  onChange={(e) => setApiKeyInput(e.target.value)}
                  placeholder="sk-proj-..."
                  autoComplete="off"
                />
                <button
                  className={`btn ${apiStatus === 'success' ? 'btn-success' : apiStatus === 'error' ? 'btn-danger' : 'btn-primary'}`}
                  onClick={handleSaveApiKey}
                  disabled={!apiKeyInput.trim() || apiStatus === 'checking'}
                >
                  {apiStatus === 'checking' ? (
                    <span className="spinner spinner-sm" />
                  ) : apiStatus === 'success' ? '✅' : apiStatus === 'error' ? '❌' : 'Test'}
                </button>
              </div>

              {apiStatus === 'error' && (
                <p className="error-msg">❌ Connection failed. Check your API key.</p>
              )}
              {apiStatus === 'success' && (
                <p className="success-msg">✅ Connected to OpenAI!</p>
              )}
            </div>
          )}
        </section>

        {/* Master Controls */}
        <section className="control-panel glass-strong">
          <h2>
            <span className="section-icon">🎮</span>
            MASTER CONTROLS
          </h2>

          <div className="control-grid">
            <button
              className={`control-btn ${isLive ? 'danger' : 'primary'}`}
              onClick={handleStartEvent}
            >
              <span className="control-icon">{isLive ? '⏹️' : '▶️'}</span>
              <span className="control-text">{isLive ? 'END EVENT' : 'START EVENT'}</span>
            </button>

            <button
              className="control-btn secondary"
              onClick={handleForceNext}
            >
              <span className="control-icon">⏭️</span>
              <span className="control-text">FORCE NEXT</span>
            </button>

            <button className="control-btn ghost">
              <span className="control-icon">🔄</span>
              <span className="control-text">RESET ALL</span>
            </button>
          </div>
        </section>

        {/* Round Status */}
        <section className="rounds-panel">
          <h2>
            <span className="section-icon">📊</span>
            ROUND STATUS
          </h2>

          <div className="rounds-list">
            {rounds.map((round, idx) => (
              <div
                key={round.id}
                className={`round-row ${idx === currentRound ? 'active' : ''} ${idx < currentRound ? 'complete' : ''}`}
              >
                <div className="round-icon">{round.emoji}</div>
                <div className="round-info">
                  <span className="round-name">{round.name}</span>
                  <span className="round-number">Round {round.id}</span>
                </div>
                <div className="round-meta">
                  <span className="participants">👥 {round.participants}</span>
                </div>
                <div className="round-status">
                  <span className={`status-badge ${idx === currentRound ? 'live' : idx < currentRound ? 'done' : 'waiting'}`}>
                    {idx === currentRound ? '🔴 LIVE' : idx < currentRound ? '✅ DONE' : '⏳ WAITING'}
                  </span>
                </div>
                <div className="round-actions">
                  {idx === currentRound && (
                    <button className="btn btn-primary btn-sm">Control</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Stats */}
        <section className="stats-section">
          <div className="stats-grid">
            <div className="stat-card glass">
              <span className="stat-icon">👥</span>
              <span className="stat-value">247</span>
              <span className="stat-label">Total Players</span>
            </div>
            <div className="stat-card glass">
              <span className="stat-icon">🚪</span>
              <span className="stat-value">8</span>
              <span className="stat-label">Active Rooms</span>
            </div>
            <div className="stat-card glass">
              <span className="stat-icon">💰</span>
              <span className="stat-value">$4.20</span>
              <span className="stat-label">API Cost</span>
            </div>
            <div className={`stat-card glass ${aiEnabled ? 'success' : 'warning'}`}>
              <span className="stat-icon">{aiEnabled ? '🤖' : '⚠️'}</span>
              <span className="stat-value">{aiEnabled ? 'ON' : 'OFF'}</span>
              <span className="stat-label">AI Status</span>
            </div>
          </div>
        </section>

        {/* Quick Links */}
        <section className="links-section">
          <a href="/spectator" target="_blank" className="quick-link spectator">
            <span className="link-icon">📺</span>
            <span className="link-text">Open Big Screen</span>
            <span className="link-arrow">→</span>
          </a>
          <a href="/" target="_blank" className="quick-link player">
            <span className="link-icon">🎮</span>
            <span className="link-text">Player View</span>
            <span className="link-arrow">→</span>
          </a>
        </section>
      </div>

      <style>{`
        .admin-page {
          min-height: 100vh;
          padding: 2rem;
          position: relative;
          background: linear-gradient(180deg, #0a0a12 0%, #0d0d1a 100%);
        }

        .admin-bg {
          position: fixed;
          inset: 0;
          pointer-events: none;
        }

        .grid-pattern {
          position: absolute;
          inset: 0;
          background-image: 
            repeating-linear-gradient(0deg, transparent, transparent 50px, rgba(255, 215, 0, 0.02) 50px, rgba(255, 215, 0, 0.02) 51px),
            repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(255, 215, 0, 0.02) 50px, rgba(255, 215, 0, 0.02) 51px);
        }

        .admin-content {
          max-width: 1100px;
          margin: 0 auto;
          position: relative;
          z-index: 10;
        }

        /* Header */
        .admin-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid var(--border-subtle);
        }

        .admin-header h1 {
          font-size: 1.5rem;
          margin-bottom: 0.25rem;
        }

        .subtitle {
          font-size: 0.75rem;
          color: var(--text-muted);
          letter-spacing: 0.2em;
        }

        .live-indicator {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1.5rem;
          background: var(--bg-card);
          border: 2px solid var(--border-subtle);
          border-radius: var(--radius-full);
          font-family: var(--font-display);
          font-size: 0.875rem;
        }

        .live-indicator.active {
          border-color: var(--neon-red);
          box-shadow: 0 0 30px var(--neon-red-glow);
        }

        .live-indicator .dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: var(--text-muted);
        }

        .live-indicator.active .dot {
          background: var(--neon-red);
          animation: livePulse 1s ease-in-out infinite;
        }

        @keyframes livePulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.2); }
        }

        .live-indicator .status {
          color: var(--text-muted);
        }

        .live-indicator.active .status {
          color: var(--neon-red);
        }

        /* AI Panel */
        .ai-panel {
          padding: 1.5rem;
          margin-bottom: 1.5rem;
          border: 2px solid var(--border-subtle);
          transition: all var(--transition-smooth);
        }

        .ai-panel.active {
          border-color: var(--neon-green);
          box-shadow: 0 0 20px rgba(0, 255, 136, 0.1);
        }

        .ai-panel.warning {
          border-color: var(--gold);
          box-shadow: 0 0 20px rgba(255, 215, 0, 0.1);
        }

        .panel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .ai-status {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .ai-icon {
          font-size: 2.5rem;
        }

        .ai-info strong {
          display: block;
          font-size: 1rem;
          margin-bottom: 0.25rem;
        }

        .ai-panel.active .ai-info strong {
          color: var(--neon-green);
        }

        .ai-detail {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .api-setup {
          margin-top: 1.5rem;
          padding-top: 1.5rem;
          border-top: 1px solid var(--border-subtle);
        }

        .setup-hint {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .input-row {
          display: flex;
          gap: 0.75rem;
        }

        .input-row input {
          flex: 1;
        }

        .error-msg {
          color: var(--neon-red);
          font-size: 0.875rem;
          margin-top: 0.75rem;
        }

        .success-msg {
          color: var(--neon-green);
          font-size: 0.875rem;
          margin-top: 0.75rem;
        }

        /* Control Panel */
        .control-panel {
          padding: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .control-panel h2, .rounds-panel h2 {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 1rem;
          color: var(--gold);
          margin-bottom: 1.25rem;
        }

        .section-icon {
          font-size: 1.25rem;
        }

        .control-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
        }

        .control-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          padding: 1.5rem 1rem;
          background: var(--bg-card);
          border: 2px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          cursor: pointer;
          transition: all var(--transition-smooth);
        }

        .control-btn .control-icon {
          font-size: 2rem;
        }

        .control-btn .control-text {
          font-family: var(--font-display);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: var(--text-secondary);
        }

        .control-btn.primary {
          border-color: var(--neon-green);
        }

        .control-btn.primary:hover {
          background: rgba(0, 255, 136, 0.1);
          box-shadow: 0 0 30px var(--neon-green-glow);
        }

        .control-btn.danger {
          border-color: var(--neon-red);
        }

        .control-btn.danger:hover {
          background: rgba(255, 51, 102, 0.1);
          box-shadow: 0 0 30px var(--neon-red-glow);
        }

        .control-btn.secondary {
          border-color: var(--gold);
        }

        .control-btn.secondary:hover {
          background: rgba(255, 215, 0, 0.1);
          box-shadow: 0 0 30px var(--gold-glow);
        }

        .control-btn.ghost:hover {
          border-color: var(--text-muted);
          background: var(--bg-elevated);
        }

        /* Rounds Panel */
        .rounds-panel {
          margin-bottom: 1.5rem;
        }

        .rounds-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .round-row {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.25rem;
          background: var(--bg-card);
          border: 2px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          transition: all var(--transition-smooth);
        }

        .round-row.active {
          border-color: var(--neon-red);
          background: rgba(255, 51, 102, 0.05);
          box-shadow: 0 0 20px rgba(255, 51, 102, 0.2);
        }

        .round-row.complete {
          opacity: 0.5;
        }

        .round-icon {
          font-size: 2rem;
        }

        .round-info {
          flex: 1;
        }

        .round-name {
          display: block;
          font-weight: 700;
          font-size: 1rem;
          margin-bottom: 0.25rem;
        }

        .round-number {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .round-meta {
          min-width: 80px;
        }

        .participants {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .status-badge {
          padding: 0.5rem 1rem;
          border-radius: var(--radius-full);
          font-family: var(--font-display);
          font-size: 0.7rem;
          font-weight: 700;
        }

        .status-badge.live {
          background: var(--neon-red);
          color: white;
          animation: livePulse 1s infinite;
        }

        .status-badge.done {
          background: var(--neon-green);
          color: var(--bg-void);
        }

        .status-badge.waiting {
          background: var(--bg-elevated);
          color: var(--text-muted);
        }

        .round-actions {
          min-width: 100px;
          text-align: right;
        }

        /* Stats */
        .stats-section {
          margin-bottom: 1.5rem;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
        }

        .stat-card {
          padding: 1.5rem;
          text-align: center;
          border: 1px solid var(--border-subtle);
          transition: all var(--transition-smooth);
        }

        .stat-card:hover {
          border-color: var(--gold);
          transform: translateY(-4px);
        }

        .stat-card.success {
          border-color: var(--neon-green);
        }

        .stat-card.warning {
          border-color: var(--gold);
        }

        .stat-icon {
          font-size: 2rem;
          display: block;
          margin-bottom: 0.75rem;
        }

        .stat-value {
          display: block;
          font-family: var(--font-display);
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--gold);
          margin-bottom: 0.25rem;
        }

        .stat-label {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        /* Quick Links */
        .links-section {
          display: flex;
          gap: 1rem;
        }

        .quick-link {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.25rem 1.5rem;
          background: var(--bg-card);
          border: 2px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          text-decoration: none;
          transition: all var(--transition-smooth);
        }

        .quick-link:hover {
          transform: translateX(8px);
        }

        .quick-link.spectator {
          border-color: var(--neon-pink);
        }

        .quick-link.spectator:hover {
          box-shadow: 0 0 30px var(--neon-pink-glow);
        }

        .quick-link.player {
          border-color: var(--neon-cyan);
        }

        .quick-link.player:hover {
          box-shadow: 0 0 30px var(--neon-cyan-glow);
        }

        .link-icon {
          font-size: 2rem;
        }

        .link-text {
          flex: 1;
          font-family: var(--font-display);
          font-weight: 700;
          color: var(--text-primary);
        }

        .link-arrow {
          font-size: 1.5rem;
          color: var(--text-muted);
          transition: transform var(--transition-fast);
        }

        .quick-link:hover .link-arrow {
          transform: translateX(5px);
        }

        /* Responsive */
        @media (max-width: 900px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .control-grid {
            grid-template-columns: 1fr;
          }

          .round-row {
            flex-wrap: wrap;
          }

          .round-meta, .round-actions {
            width: 100%;
            text-align: left;
          }
        }

        @media (max-width: 600px) {
          .admin-header {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }

          .links-section {
            flex-direction: column;
          }
        }

        .btn-success {
          background: var(--neon-green);
          color: var(--bg-void);
        }

        .btn-sm {
          padding: 0.625rem 1rem;
          font-size: 0.75rem;
        }
      `}</style>
    </div>
  )
}
