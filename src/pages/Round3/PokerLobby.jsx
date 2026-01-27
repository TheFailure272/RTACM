import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../../context/GameContext'
import SoundManager from '../../services/soundManager'

// Floating chip animation
function FloatingChips() {
  const chips = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 4 + Math.random() * 3,
    size: 1 + Math.random() * 0.5
  }))

  return (
    <div className="floating-chips">
      {chips.map(chip => (
        <span
          key={chip.id}
          className="floating-chip"
          style={{
            left: `${chip.left}%`,
            animationDelay: `${chip.delay}s`,
            animationDuration: `${chip.duration}s`,
            fontSize: `${chip.size}rem`
          }}
        >
          🪙
        </span>
      ))}
    </div>
  )
}

// Card dealing animation
function DealingCard({ index, player }) {
  return (
    <div
      className="dealing-card"
      style={{
        animationDelay: `${index * 0.15}s`,
        '--final-x': `${(index - 2.5) * 130}px`
      }}
    >
      <div className="card-inner">
        <div className="card-front">
          <span className="card-avatar">{player.avatar}</span>
          <span className="card-name">{player.name}</span>
          <div className="card-chips">
            <span>🪙</span>
            <span className="chip-amount">{player.chips}</span>
          </div>
          {player.isYou && <div className="you-badge">YOU</div>}
        </div>
      </div>
    </div>
  )
}

export default function PokerLobby() {
  const navigate = useNavigate()
  const { state, setRound3State } = useGame()
  const [isReady, setIsReady] = useState(false)
  const [dealingPhase, setDealingPhase] = useState(false)

  const demoPlayers = [
    { id: '1', name: state.player.name || 'You', chips: 1000, isYou: true, avatar: '👤' },
    { id: '2', name: 'Alex', chips: 1000, isYou: false, avatar: '🎮' },
    { id: '3', name: 'Jordan', chips: 1000, isYou: false, avatar: '📚' },
    { id: '4', name: 'Sam', chips: 1000, isYou: false, avatar: '⚡' },
    { id: '5', name: 'Casey', chips: 1000, isYou: false, avatar: '🎯' },
    { id: '6', name: 'Morgan', chips: 1000, isYou: false, avatar: '🌟' },
  ]

  const handleReady = () => {
    setIsReady(true)
    SoundManager.play('suspense')

    // Start dealing animation
    setTimeout(() => {
      setDealingPhase(true)
      SoundManager.play('cardFlip')
    }, 800)

    // Navigate after dealing completes
    setTimeout(() => {
      setRound3State({ players: demoPlayers })
      navigate('/round3/table')
    }, 2500)
  }

  return (
    <div className="poker-lobby">
      {/* Background Effects */}
      <FloatingChips />
      <div className="lobby-bg">
        <div className="spotlight spotlight-main" />
        <div className="spotlight spotlight-accent" />
        <div className="table-glow" />
      </div>

      <div className="lobby-container">
        {/* Header */}
        <header className="lobby-header">
          <div className="round-badge animate-scale-in">
            <span className="badge-glow" />
            <span className="badge-icon">🎰</span>
            <span className="badge-text">FINAL ROUND</span>
          </div>

          <h1 className="title">
            <span className="title-main">TURING</span>
            <span className="title-accent">POKER</span>
          </h1>

          <p className="tagline">6 Players. 6 Rounds. One Unhackable Human.</p>
        </header>

        {/* Rules Card */}
        <div className="rules-card glass-strong">
          <div className="card-header">
            <span className="card-icon">🃏</span>
            <h2>HOW TO PLAY</h2>
          </div>

          <div className="rules-grid stagger-children">
            <div className="rule-item">
              <span className="rule-number">01</span>
              <div className="rule-content">
                <strong>THE TARGET</strong>
                <p>Each round, one player answers a personal question</p>
              </div>
            </div>

            <div className="rule-item">
              <span className="rule-number">02</span>
              <div className="rule-content">
                <strong>THE CLONE</strong>
                <p>An AI also answers, mimicking that player's style</p>
              </div>
            </div>

            <div className="rule-item">
              <span className="rule-number">03</span>
              <div className="rule-content">
                <strong>THE BET</strong>
                <p>Others bet chips on which answer is HUMAN</p>
              </div>
            </div>

            <div className="rule-item">
              <span className="rule-number">04</span>
              <div className="rule-content">
                <strong>THE STEAL</strong>
                <p>Guess wrong? The Target takes your chips!</p>
              </div>
            </div>
          </div>

          <div className="pro-tip">
            <span className="tip-icon">💡</span>
            <p><strong>Pro Tip:</strong> As the Target, write like a bot to fool them all!</p>
          </div>
        </div>

        {/* Finalists Display */}
        {!dealingPhase ? (
          <div className="finalists-section">
            <h3>THE FINALISTS</h3>
            <div className="finalists-grid">
              {demoPlayers.map((player, i) => (
                <div
                  key={player.id}
                  className={`finalist-card ${player.isYou ? 'you' : ''}`}
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="finalist-glow" />
                  <span className="finalist-avatar">{player.avatar}</span>
                  <span className="finalist-name">{player.name}</span>
                  <div className="finalist-chips">
                    <span className="chip-icon">🪙</span>
                    <span className="chip-count">{player.chips}</span>
                  </div>
                  {player.isYou && <span className="you-ribbon">YOU</span>}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="dealing-section">
            <div className="dealing-area">
              {demoPlayers.map((player, i) => (
                <DealingCard key={player.id} index={i} player={player} />
              ))}
            </div>
            <p className="dealing-text">Dealing cards...</p>
          </div>
        )}

        {/* Enter Button */}
        {!isReady && (
          <button className="enter-button" onClick={handleReady}>
            <span className="btn-glow" />
            <span className="btn-icon">🎲</span>
            <span>ENTER THE TABLE</span>
          </button>
        )}

        {isReady && !dealingPhase && (
          <div className="ready-state">
            <div className="ready-loader" />
            <span>Preparing the table...</span>
          </div>
        )}
      </div>

      <style>{`
        .poker-lobby {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          position: relative;
          overflow: hidden;
          background: linear-gradient(180deg, #0d0d1a 0%, #1a0a0a 50%, #0d0d1a 100%);
        }

        /* Floating Chips */
        .floating-chips {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
        }

        .floating-chip {
          position: absolute;
          bottom: -50px;
          opacity: 0.3;
          animation: chipFloat 8s linear infinite;
        }

        @keyframes chipFloat {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
          }
          10% { opacity: 0.3; }
          90% { opacity: 0.3; }
          100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
          }
        }

        /* Background */
        .lobby-bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .spotlight {
          position: absolute;
          border-radius: 50%;
        }

        .spotlight-main {
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(255, 215, 0, 0.12) 0%, transparent 60%);
          top: -150px;
          left: 50%;
          transform: translateX(-50%);
          animation: spotlightPulse 4s ease-in-out infinite;
        }

        .spotlight-accent {
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(255, 68, 68, 0.08) 0%, transparent 60%);
          bottom: -100px;
          right: -100px;
          animation: spotlightPulse 5s ease-in-out infinite reverse;
        }

        @keyframes spotlightPulse {
          0%, 100% { opacity: 0.8; transform: translateX(-50%) scale(1); }
          50% { opacity: 1; transform: translateX(-50%) scale(1.1); }
        }

        .table-glow {
          position: absolute;
          bottom: 20%;
          left: 50%;
          transform: translateX(-50%);
          width: 800px;
          height: 200px;
          background: radial-gradient(ellipse, rgba(26, 92, 58, 0.3) 0%, transparent 70%);
          filter: blur(40px);
        }

        /* Container */
        .lobby-container {
          max-width: 900px;
          width: 100%;
          position: relative;
          z-index: 10;
        }

        /* Header */
        .lobby-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .round-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.625rem 1.5rem;
          background: linear-gradient(135deg, #8b0000, #cc0000);
          border-radius: var(--radius-full);
          margin-bottom: 1.5rem;
          border: 1px solid #ff4444;
          position: relative;
          overflow: hidden;
          box-shadow: 0 0 30px rgba(255, 68, 68, 0.4);
        }

        .badge-glow {
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
          animation: shimmerBadge 2s infinite;
        }

        @keyframes shimmerBadge {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        .badge-icon {
          font-size: 1.25rem;
          z-index: 1;
        }

        .badge-text {
          font-family: var(--font-display);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          color: white;
          z-index: 1;
        }

        .title {
          font-size: clamp(3.5rem, 12vw, 6rem);
          line-height: 1;
          margin-bottom: 0.75rem;
        }

        .title-main {
          display: block;
          color: white;
          text-shadow: 0 0 50px rgba(255, 255, 255, 0.3);
        }

        .title-accent {
          display: block;
          background: linear-gradient(135deg, var(--gold), #ffed4a, var(--gold));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          filter: drop-shadow(0 0 40px var(--gold-glow));
        }

        .tagline {
          color: var(--text-secondary);
          font-size: 1.125rem;
        }

        /* Rules Card */
        .rules-card {
          background: linear-gradient(135deg, rgba(26, 92, 58, 0.4), rgba(18, 18, 28, 0.9));
          border: 2px solid #2d5a3d;
          padding: 2rem;
          margin-bottom: 2rem;
          box-shadow: 
            inset 0 2px 30px rgba(0, 0, 0, 0.4),
            0 10px 50px rgba(0, 0, 0, 0.5);
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .card-icon {
          font-size: 1.75rem;
        }

        .card-header h2 {
          font-size: 1rem;
          color: var(--gold);
          text-shadow: 0 0 20px var(--gold-glow);
        }

        .rules-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .rule-item {
          display: flex;
          gap: 1rem;
          padding: 1rem;
          background: rgba(0, 0, 0, 0.4);
          border-radius: var(--radius-md);
          border: 1px solid rgba(255, 215, 0, 0.1);
          transition: all var(--transition-smooth);
        }

        .rule-item:hover {
          border-color: var(--gold);
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }

        .rule-number {
          font-family: var(--font-display);
          font-size: 1.75rem;
          font-weight: 900;
          color: var(--gold);
          line-height: 1;
          text-shadow: 0 0 20px var(--gold-glow);
        }

        .rule-content strong {
          display: block;
          font-size: 0.8rem;
          color: var(--text-primary);
          margin-bottom: 0.375rem;
          letter-spacing: 0.05em;
        }

        .rule-content p {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin: 0;
          line-height: 1.4;
        }

        .pro-tip {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem 1.25rem;
          background: rgba(255, 215, 0, 0.1);
          border: 1px solid var(--border-gold);
          border-radius: var(--radius-md);
          box-shadow: 0 0 20px rgba(255, 215, 0, 0.1);
        }

        .tip-icon {
          font-size: 1.5rem;
          animation: tipBounce 2s ease infinite;
        }

        @keyframes tipBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        .pro-tip p {
          margin: 0;
          font-size: 0.875rem;
          color: var(--gold);
        }

        /* Finalists */
        .finalists-section {
          margin-bottom: 2rem;
        }

        .finalists-section h3 {
          text-align: center;
          font-size: 0.875rem;
          color: var(--text-muted);
          letter-spacing: 0.2em;
          margin-bottom: 1.25rem;
        }

        .finalists-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 0.875rem;
        }

        .finalist-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 1.25rem 0.75rem;
          background: linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-card) 100%);
          border: 2px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          position: relative;
          overflow: hidden;
          transition: all var(--transition-smooth);
          animation: dealIn 0.5s ease forwards;
          opacity: 0;
        }

        @keyframes dealIn {
          from {
            opacity: 0;
            transform: translateY(-30px) rotateX(45deg);
          }
          to {
            opacity: 1;
            transform: translateY(0) rotateX(0);
          }
        }

        .finalist-card.you {
          border-color: var(--gold);
          background: linear-gradient(180deg, rgba(255, 215, 0, 0.15) 0%, var(--bg-card) 100%);
        }

        .finalist-card:hover {
          transform: translateY(-8px) scale(1.05);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
        }

        .finalist-card.you:hover {
          box-shadow: 0 15px 40px var(--gold-glow);
        }

        .finalist-glow {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 60%;
          height: 3px;
          background: linear-gradient(90deg, transparent, var(--gold), transparent);
          opacity: 0;
          transition: opacity var(--transition-smooth);
        }

        .finalist-card:hover .finalist-glow {
          opacity: 1;
        }

        .finalist-avatar {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
        }

        .finalist-name {
          font-size: 0.8rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          text-align: center;
        }

        .finalist-chips {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          padding: 0.375rem 0.625rem;
          background: rgba(0, 0, 0, 0.4);
          border-radius: var(--radius-sm);
        }

        .chip-icon {
          font-size: 0.875rem;
        }

        .chip-count {
          font-family: var(--font-display);
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--gold);
        }

        .you-ribbon {
          position: absolute;
          top: -6px;
          right: -6px;
          padding: 0.25rem 0.5rem;
          background: var(--gold);
          color: var(--bg-void);
          font-size: 0.5rem;
          font-weight: 700;
          border-radius: var(--radius-sm);
        }

        /* Dealing Animation */
        .dealing-section {
          margin-bottom: 2rem;
          text-align: center;
        }

        .dealing-area {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
          min-height: 160px;
        }

        .dealing-card {
          opacity: 0;
          animation: dealCard 0.6s ease forwards;
        }

        @keyframes dealCard {
          0% {
            opacity: 0;
            transform: translateX(0) translateY(-100px) rotateY(180deg) scale(0.5);
          }
          100% {
            opacity: 1;
            transform: translateX(0) translateY(0) rotateY(0) scale(1);
          }
        }

        .card-inner {
          width: 100px;
          height: 140px;
          perspective: 1000px;
        }

        .card-front {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          width: 100%;
          height: 100%;
          background: linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-card) 100%);
          border: 2px solid var(--gold);
          border-radius: var(--radius-md);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
        }

        .card-avatar {
          font-size: 2rem;
        }

        .card-name {
          font-size: 0.7rem;
          font-weight: 600;
        }

        .card-chips {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.65rem;
        }

        .chip-amount {
          font-family: var(--font-display);
          color: var(--gold);
        }

        .you-badge {
          position: absolute;
          top: -6px;
          right: -6px;
          padding: 0.2rem 0.4rem;
          background: var(--gold);
          color: var(--bg-void);
          font-size: 0.5rem;
          font-weight: 700;
          border-radius: var(--radius-xs);
        }

        .dealing-text {
          font-family: var(--font-display);
          color: var(--gold);
          font-size: 1rem;
          letter-spacing: 0.1em;
          animation: pulse 1s infinite;
        }

        /* Enter Button */
        .enter-button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          width: 100%;
          padding: 1.375rem 2rem;
          font-family: var(--font-display);
          font-size: 1.375rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: var(--bg-void);
          background: linear-gradient(135deg, var(--gold), #ffed4a);
          border: none;
          border-radius: var(--radius-lg);
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
          box-shadow: 
            0 4px 30px var(--gold-glow),
            inset 0 2px 0 rgba(255, 255, 255, 0.3);
        }

        .enter-button:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 
            0 12px 50px var(--gold-glow),
            0 0 80px rgba(255, 215, 0, 0.4),
            inset 0 2px 0 rgba(255, 255, 255, 0.3);
        }

        .btn-glow {
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
          animation: btnShimmer 2s infinite;
        }

        @keyframes btnShimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        .btn-icon {
          font-size: 1.75rem;
          z-index: 1;
        }

        .ready-state {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          padding: 1.5rem;
          font-family: var(--font-display);
          color: var(--gold);
        }

        .ready-loader {
          width: 24px;
          height: 24px;
          border: 3px solid var(--border-subtle);
          border-top-color: var(--gold);
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        /* Responsive */
        @media (max-width: 900px) {
          .finalists-grid {
            grid-template-columns: repeat(3, 1fr);
          }

          .rules-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .finalists-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .dealing-area {
            flex-wrap: wrap;
          }
        }
      `}</style>
    </div>
  )
}
