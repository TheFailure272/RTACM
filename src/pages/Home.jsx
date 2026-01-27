import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'
import SoundManager from '../services/soundManager'

// Premium floating particles - subtle and elegant
function ParticleField() {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    char: ['◆', '◇', '✦', '✧', '★', '☆'][i % 6],
    x: Math.random() * 100,
    delay: Math.random() * 8,
    duration: 12 + Math.random() * 8,
    size: 10 + Math.random() * 14
  }))

  return (
    <div className="particle-field">
      {particles.map(p => (
        <span
          key={p.id}
          className="particle"
          style={{
            left: `${p.x}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            fontSize: `${p.size}px`,
            opacity: 0.15 + Math.random() * 0.1
          }}
        >
          {p.char}
        </span>
      ))}
    </div>
  )
}

// Animated title with premium glow
function AnimatedTitle() {
  return (
    <div className="title-container">
      <h1 className="main-title">
        <span className="title-protocol">PROTOCOL</span>
        <span className="title-separator">:</span>
        <span className="title-identity">IDENTITY</span>
      </h1>
      <div className="title-glow" />
    </div>
  )
}

// Typewriter with cursor
function Typewriter({ text, delay = 800 }) {
  const [displayed, setDisplayed] = useState('')
  const [cursorVisible, setCursorVisible] = useState(true)

  useEffect(() => {
    const startDelay = setTimeout(() => {
      let i = 0
      const interval = setInterval(() => {
        if (i < text.length) {
          setDisplayed(text.slice(0, i + 1))
          i++
        } else {
          clearInterval(interval)
          setTimeout(() => setCursorVisible(false), 2000)
        }
      }, 50)
      return () => clearInterval(interval)
    }, delay)
    return () => clearTimeout(startDelay)
  }, [text, delay])

  return (
    <p className="tagline">
      {displayed}
      <span className={`cursor ${cursorVisible ? 'visible' : ''}`}>|</span>
    </p>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const { state, setPlayer } = useGame()
  const [name, setName] = useState(state.player.name || '')
  const [isJoining, setIsJoining] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(!SoundManager.isMuted())
  const inputRef = useRef(null)

  useEffect(() => {
    // Focus input after animation
    const timer = setTimeout(() => inputRef.current?.focus(), 1200)
    return () => clearTimeout(timer)
  }, [])

  const handleJoin = (e) => {
    e.preventDefault()
    if (!name.trim() || isJoining) return

    setIsJoining(true)
    setPlayer({ name: name.trim() })
    SoundManager.play('chipBet')

    setTimeout(() => {
      navigate('/round1')
    }, 1000)
  }

  const toggleSound = () => {
    const muted = SoundManager.toggleMute()
    setSoundEnabled(!muted)
  }

  return (
    <div className="home-page">
      <ParticleField />

      {/* Ambient gradient orbs */}
      <div className="ambient-layer">
        <div className="orb orb-gold" />
        <div className="orb orb-cyan" />
        <div className="orb orb-magenta" />
      </div>

      {/* Sound toggle */}
      <button className="sound-btn" onClick={toggleSound} aria-label="Toggle sound">
        {soundEnabled ? '🔊' : '🔇'}
      </button>

      <div className="home-content">
        {/* Header */}
        <header className="header">
          <div className="brand-badge">
            <span className="badge-text">ACM PRESENTS</span>
          </div>

          <AnimatedTitle />
          <Typewriter text="Can you beat the machine? Or will it beat you?" />
        </header>

        {/* Join Card */}
        <div className="join-card glass-card">
          <div className="card-accent" />

          <form onSubmit={handleJoin} className="join-form">
            <div className="form-header">
              <span className="form-icon">🎰</span>
              <h2>Enter the Arena</h2>
            </div>

            <div className="input-group">
              <label htmlFor="name">Your Codename</label>
              <input
                ref={inputRef}
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name..."
                maxLength={20}
                autoComplete="off"
                disabled={isJoining}
              />
            </div>

            <button
              type="submit"
              className={`btn btn-primary btn-lg join-btn ${isJoining ? 'loading' : ''}`}
              disabled={!name.trim() || isJoining}
            >
              {isJoining ? (
                <>
                  <span className="spinner spinner-sm" />
                  <span>Entering...</span>
                </>
              ) : (
                <>
                  <span>Join Game</span>
                  <span className="btn-arrow">→</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Round cards */}
        <div className="rounds-grid stagger-children">
          <div className="round-card">
            <div className="round-number">01</div>
            <div className="round-info">
              <h3>Uncanny Gauntlet</h3>
              <p>20 rapid-fire AI detection challenges</p>
            </div>
            <span className="round-icon">🎯</span>
          </div>

          <div className="round-card">
            <div className="round-number">02</div>
            <div className="round-info">
              <h3>Dead Internet</h3>
              <p>Find the saboteur in your squad</p>
            </div>
            <span className="round-icon">🕵️</span>
          </div>

          <div className="round-card">
            <div className="round-number">03</div>
            <div className="round-info">
              <h3>Turing Poker</h3>
              <p>Bet it all on human intuition</p>
            </div>
            <span className="round-icon">🃏</span>
          </div>
        </div>

        {/* Footer */}
        <footer className="footer">
          <p>Powered by <span className="highlight">GPT-4o</span> • Real AI. Real Stakes.</p>
          <div className="footer-links">
            <a href="/admin">Admin</a>
            <span className="divider">•</span>
            <a href="/spectator">Spectator</a>
          </div>
        </footer>
      </div>

      <style>{`
        .home-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          position: relative;
          overflow: hidden;
        }

        /* Particles */
        .particle-field {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
        }

        .particle {
          position: absolute;
          bottom: -5%;
          color: var(--gold);
          animation: particleRise linear infinite;
        }

        @keyframes particleRise {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
          }
          10% { opacity: 0.2; }
          90% { opacity: 0.2; }
          100% {
            transform: translateY(-110vh) rotate(180deg);
            opacity: 0;
          }
        }

        /* Ambient orbs */
        .ambient-layer {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
        }

        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
        }

        .orb-gold {
          width: 50vw;
          height: 50vw;
          max-width: 600px;
          max-height: 600px;
          background: radial-gradient(circle, rgba(240, 200, 80, 0.12) 0%, transparent 70%);
          top: -15%;
          left: 50%;
          transform: translateX(-50%);
          animation: orbPulse 8s ease-in-out infinite;
        }

        .orb-cyan {
          width: 30vw;
          height: 30vw;
          max-width: 400px;
          max-height: 400px;
          background: radial-gradient(circle, rgba(61, 232, 255, 0.08) 0%, transparent 70%);
          bottom: 10%;
          right: -5%;
          animation: orbPulse 10s ease-in-out infinite reverse;
        }

        .orb-magenta {
          width: 25vw;
          height: 25vw;
          max-width: 350px;
          max-height: 350px;
          background: radial-gradient(circle, rgba(233, 48, 255, 0.06) 0%, transparent 70%);
          bottom: 20%;
          left: -5%;
          animation: orbPulse 12s ease-in-out infinite;
        }

        @keyframes orbPulse {
          0%, 100% { opacity: 0.8; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.1); }
        }

        /* Sound button */
        .sound-btn {
          position: fixed;
          top: 1.5rem;
          right: 1.5rem;
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.25rem;
          background: var(--bg-card);
          border: 1px solid var(--border-medium);
          border-radius: 50%;
          cursor: pointer;
          transition: all var(--transition-smooth);
          z-index: 100;
        }

        .sound-btn:hover {
          border-color: var(--gold);
          transform: scale(1.1);
          box-shadow: 0 0 30px var(--gold-glow);
        }

        /* Content */
        .home-content {
          width: 100%;
          max-width: 720px;
          position: relative;
          z-index: 10;
        }

        /* Header */
        .header {
          text-align: center;
          margin-bottom: 2.5rem;
        }

        .brand-badge {
          display: inline-block;
          padding: 0.5rem 1.5rem;
          background: linear-gradient(135deg, rgba(240, 200, 80, 0.15), rgba(240, 200, 80, 0.05));
          border: 1px solid var(--gold);
          border-radius: var(--radius-full);
          margin-bottom: 1.75rem;
          animation: fadeInUp 0.6s var(--ease-out) forwards;
        }

        .badge-text {
          font-family: var(--font-display);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.25em;
          color: var(--gold);
        }

        .title-container {
          position: relative;
          margin-bottom: 1.25rem;
          animation: fadeInUp 0.6s var(--ease-out) 0.1s forwards;
          opacity: 0;
        }

        .main-title {
          font-size: clamp(2.75rem, 10vw, 5.5rem);
          font-weight: 900;
          line-height: 1;
          letter-spacing: -0.02em;
        }

        .title-protocol {
          display: block;
          color: var(--text-primary);
        }

        .title-separator {
          color: var(--accent-cyan);
          margin: 0 0.1em;
        }

        .title-identity {
          display: block;
          background: linear-gradient(135deg, 
            var(--gold-bright) 0%, 
            var(--gold) 50%, 
            var(--accent-cyan) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          filter: drop-shadow(0 0 40px var(--gold-glow));
        }

        .tagline {
          font-size: 1.125rem;
          color: var(--text-secondary);
          min-height: 1.5em;
          animation: fadeInUp 0.6s var(--ease-out) 0.3s forwards;
          opacity: 0;
        }

        .cursor {
          color: var(--gold);
          opacity: 0;
          transition: opacity 0.1s;
          margin-left: 2px;
        }

        .cursor.visible {
          animation: cursorBlink 0.8s ease-in-out infinite;
        }

        @keyframes cursorBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }

        /* Join Card */
        .join-card {
          padding: 2.5rem;
          margin-bottom: 2.5rem;
          position: relative;
          animation: fadeInUp 0.6s var(--ease-out) 0.4s forwards;
          opacity: 0;
        }

        .card-accent {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 40%;
          height: 3px;
          background: linear-gradient(90deg, transparent, var(--gold), transparent);
          border-radius: 0 0 4px 4px;
        }

        .join-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-header {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
        }

        .form-icon {
          font-size: 1.75rem;
        }

        .form-header h2 {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--gold);
          letter-spacing: 0.05em;
        }

        .input-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .input-group label {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        .join-btn {
          margin-top: 0.5rem;
        }

        .join-btn .btn-arrow {
          font-size: 1.25rem;
          transition: transform var(--transition-fast);
        }

        .join-btn:hover .btn-arrow {
          transform: translateX(4px);
        }

        .join-btn.loading {
          background: linear-gradient(135deg, var(--accent-green), #28cc70);
        }

        /* Rounds Grid */
        .rounds-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          margin-bottom: 2.5rem;
        }

        .round-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 1.5rem 1rem;
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          transition: all var(--transition-smooth);
          cursor: default;
          position: relative;
          overflow: hidden;
        }

        .round-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--gold), transparent);
          opacity: 0;
          transition: opacity var(--transition-smooth);
        }

        .round-card:hover {
          border-color: var(--border-medium);
          transform: translateY(-6px);
          box-shadow: var(--shadow-lg);
        }

        .round-card:hover::before {
          opacity: 1;
        }

        .round-number {
          font-family: var(--font-display);
          font-size: 2.5rem;
          font-weight: 900;
          color: var(--gold);
          line-height: 1;
          margin-bottom: 0.75rem;
          text-shadow: 0 0 30px var(--gold-glow);
        }

        .round-info h3 {
          font-size: 0.8rem;
          font-weight: 700;
          margin-bottom: 0.375rem;
          letter-spacing: 0.03em;
        }

        .round-info p {
          font-size: 0.7rem;
          color: var(--text-muted);
          line-height: 1.4;
          margin: 0;
        }

        .round-icon {
          position: absolute;
          bottom: 8px;
          right: 8px;
          font-size: 1.25rem;
          opacity: 0.25;
          transition: opacity var(--transition-smooth);
        }

        .round-card:hover .round-icon {
          opacity: 0.5;
        }

        /* Footer */
        .footer {
          text-align: center;
          animation: fadeInUp 0.6s var(--ease-out) 0.7s forwards;
          opacity: 0;
        }

        .footer p {
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-bottom: 0.75rem;
        }

        .footer .highlight {
          color: var(--accent-cyan);
          font-weight: 600;
        }

        .footer-links {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          font-size: 0.75rem;
        }

        .footer-links a {
          color: var(--text-dim);
          text-decoration: none;
          transition: color var(--transition-fast);
        }

        .footer-links a:hover {
          color: var(--gold);
        }

        .divider {
          color: var(--text-dim);
        }

        /* Responsive */
        @media (max-width: 700px) {
          .rounds-grid {
            grid-template-columns: 1fr;
          }

          .round-card {
            flex-direction: row;
            text-align: left;
            gap: 1rem;
            padding: 1.25rem;
          }

          .round-number {
            font-size: 2rem;
            margin-bottom: 0;
            min-width: 3rem;
          }

          .round-info {
            flex: 1;
          }

          .round-icon {
            position: static;
            font-size: 1.5rem;
            opacity: 0.4;
          }

          .join-card {
            padding: 1.75rem;
          }

          .main-title {
            font-size: clamp(2.25rem, 12vw, 3.5rem);
          }
        }
      `}</style>
    </div>
  )
}
