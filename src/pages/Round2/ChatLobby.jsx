import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../../context/GameContext'
import SoundManager from '../../services/soundManager'

const MISSIONS = [
  { id: 1, title: 'HEADLINER CANCELLED', emoji: '🎤', desc: 'Main performer just cancelled 2 hours before fest' },
  { id: 2, title: 'BUDGET CRISIS', emoji: '💸', desc: 'Treasurer lost the budget in crypto' },
  { id: 3, title: 'VENUE FLOODED', emoji: '🌧️', desc: 'Rain flooded the outdoor venue' },
]

export default function ChatLobby() {
  const navigate = useNavigate()
  const { state, setRound2State } = useGame()
  const [isMatching, setIsMatching] = useState(false)
  const [matchPhase, setMatchPhase] = useState(0)
  const [players, setPlayers] = useState([])

  const allPlayers = [
    { id: '2', name: 'Alex', avatar: '🎮' },
    { id: '3', name: 'Jordan', avatar: '📚' },
    { id: '4', name: 'Sam', avatar: '⚡' },
    { id: 'bot', name: 'Casey', avatar: '🎯', isBot: true },
  ]

  const matchTexts = ['Scanning network...', 'Finding squad...', 'Injecting saboteur...', 'Ready!']

  const startMatch = () => {
    setIsMatching(true)
    SoundManager.play('suspense')

    // Progress phases
    let phase = 0
    const phaseTimer = setInterval(() => {
      phase++
      setMatchPhase(phase)
      if (phase >= matchTexts.length - 1) clearInterval(phaseTimer)
    }, 700)

    // Add players one by one
    allPlayers.forEach((p, i) => {
      setTimeout(() => {
        setPlayers(prev => [...prev, p])
        SoundManager.play('chipBet')
      }, 900 + i * 400)
    })

    // Navigate
    setTimeout(() => {
      const code = Math.random().toString(36).substring(2, 8).toUpperCase()
      const mission = MISSIONS[Math.floor(Math.random() * MISSIONS.length)]
      setRound2State({
        roomCode: code,
        mission,
        players: [{ id: '1', name: state.player.name || 'You', isYou: true }, ...allPlayers]
      })
      navigate(`/round2/room/${code}`)
    }, 3500)
  }

  return (
    <div className="lobby-page">
      {/* Ambient bg */}
      <div className="ambient-bg">
        <div className="orb orb-magenta" />
        <div className="orb orb-cyan" />
      </div>

      <div className="lobby-content">
        <header className="lobby-header">
          <span className="badge badge-outline">Round 2</span>
          <h1>
            <span className="title-main">DEAD</span>
            <span className="title-accent">INTERNET</span>
          </h1>
          <p className="subtitle">Find the saboteur hiding in your squad</p>
        </header>

        <div className="info-card glass-card">
          <div className="card-header">
            <span className="card-icon">🕵️</span>
            <h2>The Mission</h2>
          </div>

          <div className="rules-grid">
            <div className="rule">
              <span className="rule-icon">👥</span>
              <div>
                <strong>Squad of 5</strong>
                <p>Join a group chat with 4 others</p>
              </div>
            </div>
            <div className="rule">
              <span className="rule-icon">🤖</span>
              <div>
                <strong>Hidden Saboteur</strong>
                <p>One member is secretly an AI</p>
              </div>
            </div>
            <div className="rule">
              <span className="rule-icon">🚨</span>
              <div>
                <strong>Crisis Mode</strong>
                <p>Work together to solve problems</p>
              </div>
            </div>
            <div className="rule">
              <span className="rule-icon">🗳️</span>
              <div>
                <strong>Vote to Survive</strong>
                <p>Identify the AI or be eliminated</p>
              </div>
            </div>
          </div>

          <div className="warning">
            <span>⚠️</span>
            <p>Wrong vote = <span className="red">entire squad eliminated!</span></p>
          </div>
        </div>

        {/* Matching display */}
        {isMatching && (
          <div className="matching-panel glass-card">
            <div className="match-status">
              <div className="match-spinner" />
              <span className="match-text">{matchTexts[matchPhase]}</span>
            </div>
            <div className="players-row">
              <div className="player-avatar you">
                <span>👤</span>
                <span className="name">{state.player?.name || 'You'}</span>
              </div>
              {players.map(p => (
                <div key={p.id} className="player-avatar">
                  <span>{p.avatar}</span>
                  <span className="name">{p.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {!isMatching && (
          <button className="btn btn-primary btn-lg join-btn" onClick={startMatch}>
            <span>🔍</span>
            <span>Find a Squad</span>
          </button>
        )}
      </div>

      <style>{`
        .lobby-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          position: relative;
          overflow: hidden;
        }

        .ambient-bg {
          position: fixed;
          inset: 0;
          pointer-events: none;
        }

        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
        }

        .orb-magenta {
          width: 40vw;
          height: 40vw;
          max-width: 500px;
          max-height: 500px;
          background: radial-gradient(circle, rgba(233, 48, 255, 0.12) 0%, transparent 70%);
          top: -10%;
          right: -10%;
        }

        .orb-cyan {
          width: 35vw;
          height: 35vw;
          max-width: 450px;
          max-height: 450px;
          background: radial-gradient(circle, rgba(61, 232, 255, 0.08) 0%, transparent 70%);
          bottom: -10%;
          left: -10%;
        }

        .lobby-content {
          width: 100%;
          max-width: 700px;
          position: relative;
          z-index: 10;
        }

        .lobby-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .lobby-header .badge {
          margin-bottom: 1rem;
        }

        .lobby-header h1 {
          font-size: clamp(2.5rem, 10vw, 4.5rem);
          line-height: 1;
          margin-bottom: 0.75rem;
        }

        .title-main {
          display: block;
          color: var(--text-primary);
        }

        .title-accent {
          display: block;
          background: linear-gradient(135deg, var(--accent-magenta), var(--accent-cyan));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          filter: drop-shadow(0 0 30px var(--accent-magenta-glow));
        }

        .subtitle {
          color: var(--text-secondary);
          font-size: 1rem;
        }

        .info-card {
          padding: 2rem;
          margin-bottom: 1.5rem;
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .card-icon {
          font-size: 1.5rem;
        }

        .card-header h2 {
          font-size: 1rem;
          color: var(--accent-magenta);
        }

        .rules-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .rule {
          display: flex;
          gap: 0.75rem;
          padding: 1rem;
          background: var(--bg-dark);
          border-radius: var(--radius-md);
          border: 1px solid var(--border-subtle);
        }

        .rule-icon {
          font-size: 1.5rem;
        }

        .rule strong {
          display: block;
          font-size: 0.8rem;
          margin-bottom: 0.25rem;
        }

        .rule p {
          font-size: 0.7rem;
          color: var(--text-muted);
          margin: 0;
        }

        .warning {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem;
          background: rgba(255, 64, 96, 0.08);
          border: 1px solid var(--accent-red);
          border-radius: var(--radius-md);
        }

        .warning span:first-child {
          font-size: 1.25rem;
        }

        .warning p {
          margin: 0;
          font-size: 0.875rem;
        }

        .red {
          color: var(--accent-red);
          font-weight: 600;
        }

        .matching-panel {
          padding: 2rem;
          margin-bottom: 1.5rem;
          text-align: center;
        }

        .match-status {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .match-spinner {
          width: 32px;
          height: 32px;
          border: 3px solid var(--border-medium);
          border-top-color: var(--accent-cyan);
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .match-text {
          font-family: var(--font-display);
          font-size: 1rem;
          color: var(--accent-cyan);
        }

        .players-row {
          display: flex;
          justify-content: center;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .player-avatar {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          animation: playerAppear 0.4s var(--ease-out);
        }

        @keyframes playerAppear {
          from {
            opacity: 0;
            transform: scale(0.5) translateY(10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .player-avatar span:first-child {
          font-size: 2.5rem;
        }

        .player-avatar .name {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .player-avatar.you .name {
          color: var(--gold);
          font-weight: 600;
        }

        .join-btn {
          width: 100%;
          gap: 0.75rem;
        }

        .join-btn span:first-child {
          font-size: 1.25rem;
        }

        @media (max-width: 600px) {
          .rules-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  )
}
