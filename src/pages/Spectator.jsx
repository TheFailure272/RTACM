import { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts'

export default function Spectator() {
    const [phase, setPhase] = useState('poker') // 'gauntlet' | 'chat' | 'poker'
    const [bettingData, setBettingData] = useState([
        { answer: 'A', bets: 2400 },
        { answer: 'B', bets: 1800 },
    ])

    // Demo data for spectator view
    const players = [
        { name: 'Alex', chips: 1350, trend: 'up' },
        { name: 'Jordan', chips: 1200, trend: 'up' },
        { name: 'Sam', chips: 980, trend: 'down' },
        { name: 'Casey', chips: 870, trend: 'down' },
        { name: 'Morgan', chips: 650, trend: 'down' },
        { name: 'Taylor', chips: 450, trend: 'down' },
    ]

    const currentQuestion = "What is your biggest fear?"
    const currentTarget = "Alex"

    // Simulate betting updates
    useEffect(() => {
        const interval = setInterval(() => {
            setBettingData(prev => [
                { answer: 'A', bets: prev[0].bets + Math.floor(Math.random() * 200 - 50) },
                { answer: 'B', bets: prev[1].bets + Math.floor(Math.random() * 200 - 50) },
            ])
        }, 2000)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className="spectator-page">
            {/* Header Banner */}
            <header className="spectator-header">
                <div className="event-title">
                    <span className="acm-badge">ACM PRESENTS</span>
                    <h1>PROTOCOL: IDENTITY</h1>
                </div>
                <div className="round-indicator">
                    <span className="round-label">FINAL ROUND</span>
                    <span className="round-name">TURING POKER</span>
                </div>
            </header>

            {/* Main Display */}
            <main className="spectator-main">
                {/* Left: Leaderboard */}
                <div className="leaderboard-panel">
                    <h2>CHIP STANDINGS</h2>
                    <div className="standings-list">
                        {players.map((player, idx) => (
                            <div key={player.name} className={`standing-row ${idx === 0 ? 'leader' : ''}`}>
                                <span className="rank">#{idx + 1}</span>
                                <span className="name">{player.name}</span>
                                <span className="chips">
                                    🪙 {player.chips}
                                    <span className={`trend ${player.trend}`}>
                                        {player.trend === 'up' ? '▲' : '▼'}
                                    </span>
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Center: Current Duel */}
                <div className="duel-panel">
                    <div className="target-display">
                        <span className="label">INTERROGATING</span>
                        <span className="target-name">{currentTarget}</span>
                    </div>

                    <div className="question-display">
                        <span className="label">THE QUESTION</span>
                        <h2>"{currentQuestion}"</h2>
                    </div>

                    <div className="answers-display">
                        <div className="answer-box">
                            <span className="answer-label">ANSWER A</span>
                            <p>"honestly? being alone forever lol"</p>
                        </div>
                        <div className="vs">VS</div>
                        <div className="answer-box">
                            <span className="answer-label">ANSWER B</span>
                            <p>"The existential weight of unfulfilled potential"</p>
                        </div>
                    </div>
                </div>

                {/* Right: Betting Chart */}
                <div className="betting-panel">
                    <h2>BETTING VOLUME</h2>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={bettingData} layout="vertical">
                                <XAxis type="number" hide />
                                <YAxis
                                    type="category"
                                    dataKey="answer"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#ffd700', fontSize: 48, fontFamily: 'Orbitron' }}
                                />
                                <Bar dataKey="bets" radius={[0, 10, 10, 0]}>
                                    <Cell fill="#00f5ff" />
                                    <Cell fill="#ff00aa" />
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="bet-totals">
                        <div className="bet-total cyan">
                            <span className="label">ANSWER A</span>
                            <span className="value">🪙 {bettingData[0].bets}</span>
                        </div>
                        <div className="bet-total pink">
                            <span className="label">ANSWER B</span>
                            <span className="value">🪙 {bettingData[1].bets}</span>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer Ticker */}
            <footer className="spectator-footer">
                <div className="ticker">
                    <span>🎰 TURING POKER — THE FINAL SHOWDOWN 🎰</span>
                    <span>Can they tell human from machine? 🤖</span>
                    <span>6 Players. 6000 Chips. 1 Winner. 👑</span>
                </div>
            </footer>

            <style>{`
        .spectator-page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: radial-gradient(ellipse at center, #1a1a2e 0%, #0a0a0f 100%);
          overflow: hidden;
        }

        .spectator-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 2rem 3rem;
          background: linear-gradient(180deg, rgba(0,0,0,0.8) 0%, transparent 100%);
        }

        .acm-badge {
          display: block;
          font-size: 1rem;
          color: var(--gold);
          letter-spacing: 0.3em;
          margin-bottom: 0.5rem;
        }

        .spectator-header h1 {
          font-size: 4rem;
          letter-spacing: 0.1em;
        }

        .round-indicator {
          text-align: right;
        }

        .round-label {
          display: block;
          font-size: 1rem;
          color: var(--neon-red);
          letter-spacing: 0.2em;
        }

        .round-name {
          font-family: var(--font-display);
          font-size: 2rem;
          font-weight: 700;
          color: var(--gold);
        }

        .spectator-main {
          flex: 1;
          display: grid;
          grid-template-columns: 300px 1fr 350px;
          gap: 2rem;
          padding: 2rem 3rem;
        }

        /* Leaderboard */
        .leaderboard-panel h2, .betting-panel h2 {
          font-size: 1rem;
          color: var(--text-muted);
          letter-spacing: 0.15em;
          margin-bottom: 1.5rem;
        }

        .standings-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .standing-row {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem 1.25rem;
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
        }

        .standing-row.leader {
          border-color: var(--gold);
          background: linear-gradient(135deg, rgba(255, 215, 0, 0.1), transparent);
        }

        .standing-row .rank {
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--gold);
          min-width: 2.5rem;
        }

        .standing-row .name {
          flex: 1;
          font-size: 1.25rem;
          font-weight: 600;
        }

        .standing-row .chips {
          font-family: var(--font-display);
          font-size: 1rem;
          color: var(--gold);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .trend {
          font-size: 0.75rem;
        }

        .trend.up { color: var(--neon-green); }
        .trend.down { color: var(--neon-red); }

        /* Center Duel */
        .duel-panel {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 2rem;
        }

        .target-display, .question-display {
          text-align: center;
        }

        .target-display .label, .question-display .label {
          display: block;
          font-size: 0.875rem;
          color: var(--text-muted);
          letter-spacing: 0.2em;
          margin-bottom: 0.5rem;
        }

        .target-name {
          font-family: var(--font-display);
          font-size: 3rem;
          font-weight: 900;
          color: var(--gold);
          text-shadow: 0 0 30px var(--gold-glow);
        }

        .question-display h2 {
          font-size: 2.5rem;
          font-weight: 400;
          font-style: italic;
          color: var(--text-primary);
          max-width: 600px;
        }

        .answers-display {
          display: flex;
          align-items: center;
          gap: 2rem;
          width: 100%;
          max-width: 900px;
        }

        .answer-box {
          flex: 1;
          padding: 2rem;
          background: var(--bg-card);
          border: 2px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          text-align: center;
        }

        .answer-box:first-child {
          border-color: var(--neon-cyan);
        }

        .answer-box:last-child {
          border-color: var(--neon-pink);
        }

        .answer-label {
          display: block;
          font-family: var(--font-display);
          font-size: 1rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .answer-box:first-child .answer-label { color: var(--neon-cyan); }
        .answer-box:last-child .answer-label { color: var(--neon-pink); }

        .answer-box p {
          font-size: 1.5rem;
          line-height: 1.5;
        }

        .vs {
          font-family: var(--font-display);
          font-size: 2rem;
          font-weight: 900;
          color: var(--text-muted);
        }

        /* Betting Panel */
        .chart-container {
          margin-bottom: 1.5rem;
        }

        .bet-totals {
          display: flex;
          gap: 1rem;
        }

        .bet-total {
          flex: 1;
          padding: 1rem;
          background: var(--bg-card);
          border-radius: var(--radius-md);
          text-align: center;
        }

        .bet-total.cyan { border: 2px solid var(--neon-cyan); }
        .bet-total.pink { border: 2px solid var(--neon-pink); }

        .bet-total .label {
          display: block;
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-bottom: 0.5rem;
        }

        .bet-total .value {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 700;
        }

        .bet-total.cyan .value { color: var(--neon-cyan); }
        .bet-total.pink .value { color: var(--neon-pink); }

        /* Footer Ticker */
        .spectator-footer {
          padding: 1rem 0;
          background: var(--bg-card);
          border-top: 1px solid var(--border-gold);
          overflow: hidden;
        }

        .ticker {
          display: flex;
          gap: 4rem;
          animation: scroll 20s linear infinite;
          white-space: nowrap;
        }

        .ticker span {
          font-family: var(--font-display);
          font-size: 1.25rem;
          color: var(--gold);
          letter-spacing: 0.1em;
        }

        @keyframes scroll {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }

        @media (max-width: 1200px) {
          .spectator-main {
            grid-template-columns: 1fr;
          }
          
          .leaderboard-panel, .betting-panel {
            display: none;
          }
        }
      `}</style>
        </div>
    )
}
