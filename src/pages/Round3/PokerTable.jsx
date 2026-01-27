import { useState, useEffect, useRef } from 'react'
import { useGame } from '../../context/GameContext'
import { generateCloneResponse, isAIConfigured } from '../../services/aiService'
import SoundManager from '../../services/soundManager'

// Poker questions for the game
const POKER_QUESTIONS = [
  "If you could time travel, where would you go?",
  "What is your biggest fear?",
  "What's your most embarrassing college moment?",
  "What would you do with a million dollars?",
  "Describe your ideal weekend",
  "What's a secret talent you have?",
  "What's the worst advice you've ever received?",
  "If you could have dinner with anyone, who would it be?",
  "What's the most impulsive thing you've ever done?",
  "What keeps you up at night?",
  "What's your unpopular opinion?",
  "Describe yourself in three words",
]

// Game phases
const PHASE = {
  WAITING: 'waiting',
  QUESTION: 'question',
  ANSWERING: 'answering',
  BETTING: 'betting',
  REVEAL: 'reveal',
  RESULTS: 'results',
  GAMEOVER: 'gameover'
}

export default function PokerTable() {
  const { state, updateChips, setRound3State, setPlayer } = useGame()

  // Initialize players with chat history from Round 2 if available
  const playerChatHistory = state.player?.chatHistory || ['lol', 'idk man', 'thats crazy']

  const [players, setPlayers] = useState([
    { id: '1', name: state.player?.name || 'You', chips: 1000, isYou: true, chatHistory: playerChatHistory, avatar: '👤' },
    { id: '2', name: 'Alex', chips: 1000, isYou: false, chatHistory: ['lol i hate mondays', 'bruh the wifi is so bad', 'anyone got notes?'], avatar: '🎮' },
    { id: '3', name: 'Jordan', chips: 1000, isYou: false, chatHistory: ['Has anyone done the assignment?', 'I think the deadline is tomorrow', 'Let me know if you need help'], avatar: '📚' },
    { id: '4', name: 'Sam', chips: 1000, isYou: false, chatHistory: ['yooo', 'nah im good', 'lets gooo', 'fr fr'], avatar: '⚡' },
    { id: '5', name: 'Casey', chips: 1000, isYou: false, chatHistory: ['I was thinking we could study together', 'The library closes at 10pm', 'Sure, sounds good'], avatar: '🎯' },
    { id: '6', name: 'Morgan', chips: 1000, isYou: false, chatHistory: ['idk man', 'whatever works', 'cool cool', 'bet'], avatar: '🌟' },
  ])

  const [phase, setPhase] = useState(PHASE.WAITING)
  const [currentRound, setCurrentRound] = useState(0)
  const [targetIndex, setTargetIndex] = useState(0)
  const [question, setQuestion] = useState('')
  const [usedQuestions, setUsedQuestions] = useState([])

  const [humanAnswer, setHumanAnswer] = useState('')
  const [cloneAnswer, setCloneAnswer] = useState('')
  const [answerOrder, setAnswerOrder] = useState([])
  const [isGeneratingClone, setIsGeneratingClone] = useState(false)

  const [betAmount, setBetAmount] = useState(100)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [allBets, setAllBets] = useState({})

  const [timeLeft, setTimeLeft] = useState(30)
  const timerRef = useRef(null)

  const [myAnswer, setMyAnswer] = useState('')
  const [showChipAnimation, setShowChipAnimation] = useState(false)
  const [aiEnabled, setAiEnabled] = useState(false)

  const target = players[targetIndex]
  const isTarget = target?.isYou

  useEffect(() => {
    setAiEnabled(isAIConfigured())
    setTimeout(() => startRound(), 1500)
    return () => clearInterval(timerRef.current)
  }, [])

  function getRandomQuestion() {
    const available = POKER_QUESTIONS.filter(q => !usedQuestions.includes(q))
    if (available.length === 0) return POKER_QUESTIONS[0]
    return available[Math.floor(Math.random() * available.length)]
  }

  function startRound() {
    SoundManager.play('suspense')

    const q = getRandomQuestion()
    setQuestion(q)
    setUsedQuestions(prev => [...prev, q])

    setHumanAnswer('')
    setCloneAnswer('')
    setMyAnswer('')
    setSelectedAnswer(null)
    setAllBets({})
    setBetAmount(100)
    setIsGeneratingClone(false)

    setPhase(PHASE.QUESTION)

    setTimeout(() => {
      setPhase(PHASE.ANSWERING)
      startTimer(30, () => submitAnswer())
    }, 3000)
  }

  function startTimer(seconds, onComplete) {
    setTimeLeft(seconds)
    clearInterval(timerRef.current)

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current)
          onComplete()
          return 0
        }
        if (prev <= 5) SoundManager.play('tick')
        return prev - 1
      })
    }, 1000)
  }

  async function submitAnswer() {
    clearInterval(timerRef.current)
    setIsGeneratingClone(true)

    // Get human answer
    const human = isTarget ? (myAnswer || 'honestly idk lol') : generateDemoAnswer()
    setHumanAnswer(human)

    // Generate AI clone response
    let clone
    if (aiEnabled) {
      clone = await generateCloneResponse(
        target.chatHistory,
        question,
        target.name
      )
    } else {
      // Fallback if no API key
      clone = generateFallbackClone()
    }
    setCloneAnswer(clone)
    setIsGeneratingClone(false)

    // Randomize order
    const order = Math.random() > 0.5 ? ['human', 'clone'] : ['clone', 'human']
    setAnswerOrder(order)

    setPhase(PHASE.BETTING)
    SoundManager.play('cardFlip')

    startTimer(20, () => revealAnswer())
  }

  function generateDemoAnswer() {
    const answers = [
      "honestly? probably failing this semester lmao",
      "idk man its complicated",
      "bruh dont even get me started",
      "lol thats actually a good question",
      "ngl i think about this a lot",
      "wait why are you asking me this haha"
    ]
    return answers[Math.floor(Math.random() * answers.length)]
  }

  function generateFallbackClone() {
    const fallbacks = [
      "I find this question quite intriguing and thought-provoking.",
      "That's an interesting query that merits careful consideration.",
      "I believe the answer to that would depend on various factors.",
      "hmm thats a good one, let me think...",
      "honestly idk lol",
      "bruh thats deep",
    ]
    return fallbacks[Math.floor(Math.random() * fallbacks.length)]
  }

  function placeBet() {
    if (!selectedAnswer || isTarget) return

    SoundManager.play('chipBet')
    setShowChipAnimation(true)
    setTimeout(() => setShowChipAnimation(false), 500)

    const myPlayer = players.find(p => p.isYou)
    setAllBets(prev => ({
      ...prev,
      [myPlayer.id]: { answer: selectedAnswer, amount: betAmount }
    }))

    simulateOtherBets()
  }

  function simulateOtherBets() {
    players.forEach(player => {
      if (player.isYou || player.id === target.id) return

      setTimeout(() => {
        const randomAnswer = Math.random() > 0.5 ? 'A' : 'B'
        const randomAmount = Math.floor(Math.random() * 3 + 1) * 100

        setAllBets(prev => ({
          ...prev,
          [player.id]: { answer: randomAnswer, amount: Math.min(randomAmount, player.chips) }
        }))
      }, Math.random() * 3000 + 1000)
    })
  }

  function revealAnswer() {
    clearInterval(timerRef.current)
    setPhase(PHASE.REVEAL)
    SoundManager.play('suspense')

    setTimeout(() => calculateResults(), 3000)
  }

  function calculateResults() {
    setPhase(PHASE.RESULTS)

    const correctAnswer = answerOrder[0] === 'human' ? 'A' : 'B'

    setPlayers(prevPlayers => {
      const updated = [...prevPlayers]
      let targetGains = 0

      Object.entries(allBets).forEach(([playerId, bet]) => {
        const playerIndex = updated.findIndex(p => p.id === playerId)
        if (playerIndex === -1) return

        if (bet.answer === correctAnswer) {
          updated[playerIndex].chips += bet.amount
          SoundManager.play('chipWin')
        } else {
          updated[playerIndex].chips -= bet.amount
          targetGains += bet.amount
          SoundManager.play('chipLose')
        }
      })

      const targetIdx = updated.findIndex(p => p.id === target.id)
      if (targetIdx !== -1) {
        updated[targetIdx].chips += targetGains
      }

      return updated
    })

    setTimeout(() => {
      const nextRound = currentRound + 1
      if (nextRound >= 6) {
        setPhase(PHASE.GAMEOVER)
      } else {
        setCurrentRound(nextRound)
        setTargetIndex((targetIndex + 1) % players.length)
        startRound()
      }
    }, 5000)
  }

  const answerA = answerOrder[0] === 'human' ? humanAnswer : cloneAnswer
  const answerB = answerOrder[1] === 'human' ? humanAnswer : cloneAnswer
  const correctAnswer = answerOrder[0] === 'human' ? 'A' : 'B'

  // Calculate player positions around the poker table
  const getPlayerPosition = (index, total) => {
    const angle = (index / total) * Math.PI + Math.PI
    const radiusX = 42
    const radiusY = 35
    return {
      left: `${50 + radiusX * Math.cos(angle)}%`,
      top: `${50 + radiusY * Math.sin(angle)}%`,
    }
  }

  return (
    <div className="poker-page">
      {/* Ambient Casino Background */}
      <div className="casino-bg">
        <div className="spotlight spotlight-1" />
        <div className="spotlight spotlight-2" />
      </div>

      {/* Header */}
      <header className="poker-header">
        <div className="header-left">
          <span className="round-label">ROUND</span>
          <span className="round-value">{currentRound + 1}/6</span>
        </div>
        <div className="header-center">
          <h1>🎰 TURING POKER 🎰</h1>
          {aiEnabled && <span className="ai-indicator">🤖 AI Active</span>}
        </div>
        <div className="header-right">
          <span className="timer-label">TIME</span>
          <span className={`timer-value ${timeLeft <= 5 ? 'danger' : ''}`}>
            {timeLeft}s
          </span>
        </div>
      </header>

      {/* Main Poker Table */}
      <div className="table-wrapper">
        <div className="poker-table">
          <div className="table-felt">
            {/* Center logo */}
            <div className="table-logo">
              <span className="logo-text">PROTOCOL</span>
              <span className="logo-subtitle">IDENTITY</span>
            </div>

            {/* Dealer chip / Current target indicator */}
            <div className="dealer-area">
              {phase !== PHASE.WAITING && phase !== PHASE.GAMEOVER && (
                <div className="target-indicator">
                  <span className="target-crown">👑</span>
                  <span className="target-name">{target?.name}</span>
                  <span className="target-label">IN THE HOT SEAT</span>
                </div>
              )}
            </div>

            {/* Question Card in center */}
            {phase !== PHASE.WAITING && phase !== PHASE.GAMEOVER && (
              <div className="center-card">
                <div className="question-card">
                  <span className="card-label">THE QUESTION</span>
                  <p className="card-text">"{question}"</p>
                </div>
              </div>
            )}

            {/* Player Seats */}
            {players.map((player, idx) => {
              const pos = getPlayerPosition(idx, players.length)
              const isCurrentTarget = player.id === target?.id
              const playerBet = allBets[player.id]

              return (
                <div
                  key={player.id}
                  className={`player-seat ${isCurrentTarget ? 'target' : ''} ${player.isYou ? 'you' : ''}`}
                  style={{ left: pos.left, top: pos.top }}
                >
                  <div className="seat-chip-stack">
                    <span className="chip-icon">🪙</span>
                    <span className="chip-count">{player.chips}</span>
                  </div>
                  <div className="seat-avatar">
                    {player.avatar}
                    {isCurrentTarget && <span className="crown-badge">👑</span>}
                  </div>
                  <div className="seat-name">
                    {player.name}
                    {player.isYou && <span className="you-tag">YOU</span>}
                  </div>
                  {playerBet && (
                    <div className={`bet-chip ${playerBet.answer}`}>
                      {playerBet.answer} • {playerBet.amount}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className="table-rail" />
        </div>
      </div>

      {/* Action Panel */}
      <div className="action-panel glass">
        {/* Answering Phase */}
        {phase === PHASE.ANSWERING && isTarget && (
          <div className="answer-section">
            <h3>🎤 YOUR TURN TO ANSWER</h3>
            <p className="hint">Pro tip: Write like a bot to trick them!</p>
            <textarea
              value={myAnswer}
              onChange={(e) => setMyAnswer(e.target.value)}
              placeholder="Type your answer..."
              maxLength={200}
              autoFocus
            />
            <button className="btn btn-primary" onClick={submitAnswer} disabled={!myAnswer.trim()}>
              LOCK IN ANSWER
            </button>
          </div>
        )}

        {phase === PHASE.ANSWERING && !isTarget && (
          <div className="waiting-section">
            <div className="pulse-loader" />
            <p>{target?.name} is crafting their answer...</p>
          </div>
        )}

        {/* Generating Clone */}
        {isGeneratingClone && (
          <div className="waiting-section">
            <div className="pulse-loader ai" />
            <p>🤖 AI Clone is thinking...</p>
          </div>
        )}

        {/* Betting Phase */}
        {(phase === PHASE.BETTING || phase === PHASE.REVEAL || phase === PHASE.RESULTS) && !isGeneratingClone && (
          <div className="betting-section">
            {/* Two Answer Cards */}
            <div className="answer-cards">
              <button
                className={`answer-card card-a ${selectedAnswer === 'A' ? 'selected' : ''} ${phase === PHASE.RESULTS ? (correctAnswer === 'A' ? 'correct' : 'wrong') : ''}`}
                onClick={() => phase === PHASE.BETTING && !isTarget && setSelectedAnswer('A')}
                disabled={phase !== PHASE.BETTING || isTarget}
              >
                <span className="card-badge">A</span>
                <p className="card-answer">{answerA || '...'}</p>
                {phase === PHASE.RESULTS && (
                  <span className={`reveal-tag ${correctAnswer === 'A' ? 'human' : 'clone'}`}>
                    {correctAnswer === 'A' ? '👤 HUMAN' : '🤖 CLONE'}
                  </span>
                )}
              </button>

              <div className="vs-badge">VS</div>

              <button
                className={`answer-card card-b ${selectedAnswer === 'B' ? 'selected' : ''} ${phase === PHASE.RESULTS ? (correctAnswer === 'B' ? 'correct' : 'wrong') : ''}`}
                onClick={() => phase === PHASE.BETTING && !isTarget && setSelectedAnswer('B')}
                disabled={phase !== PHASE.BETTING || isTarget}
              >
                <span className="card-badge">B</span>
                <p className="card-answer">{answerB || '...'}</p>
                {phase === PHASE.RESULTS && (
                  <span className={`reveal-tag ${correctAnswer === 'B' ? 'human' : 'clone'}`}>
                    {correctAnswer === 'B' ? '👤 HUMAN' : '🤖 CLONE'}
                  </span>
                )}
              </button>
            </div>

            {/* Bet Controls */}
            {phase === PHASE.BETTING && !isTarget && (
              <div className="bet-controls">
                <div className="bet-slider-row">
                  <span className="bet-label">BET AMOUNT</span>
                  <div className="slider-container">
                    <span className="bet-value">🪙 {betAmount}</span>
                    <input
                      type="range"
                      min={100}
                      max={players.find(p => p.isYou)?.chips || 1000}
                      step={100}
                      value={betAmount}
                      onChange={(e) => setBetAmount(Number(e.target.value))}
                    />
                  </div>
                </div>
                <button
                  className={`btn btn-primary bet-button ${showChipAnimation ? 'chip-fly' : ''}`}
                  onClick={placeBet}
                  disabled={!selectedAnswer || allBets[players.find(p => p.isYou)?.id]}
                >
                  {allBets[players.find(p => p.isYou)?.id]
                    ? `✓ BET LOCKED ON ${allBets[players.find(p => p.isYou)?.id].answer}`
                    : `PLACE ${betAmount} ON ${selectedAnswer || '?'}`
                  }
                </button>
              </div>
            )}

            {phase === PHASE.BETTING && isTarget && (
              <div className="target-message">
                <span className="icon">🎭</span>
                <p>You're the target. Watch them squirm.</p>
              </div>
            )}

            {phase === PHASE.REVEAL && (
              <div className="reveal-message">
                <div className="reveal-spinner" />
                <p>REVEALING THE TRUTH...</p>
              </div>
            )}
          </div>
        )}

        {/* Game Over */}
        {phase === PHASE.GAMEOVER && (
          <div className="gameover-section">
            <h2>🏆 GAME OVER</h2>
            <div className="final-leaderboard">
              {[...players]
                .sort((a, b) => b.chips - a.chips)
                .map((player, idx) => (
                  <div key={player.id} className={`leaderboard-row ${idx === 0 ? 'winner' : ''}`}>
                    <span className="rank">{idx === 0 ? '👑' : `#${idx + 1}`}</span>
                    <span className="name">{player.name}</span>
                    <span className="chips">🪙 {player.chips}</span>
                  </div>
                ))
              }
            </div>
            <p className="winner-title">
              <strong>{players.sort((a, b) => b.chips - a.chips)[0]?.name}</strong> is
              <span className="gold"> THE UNHACKABLE HUMAN</span>
            </p>
          </div>
        )}
      </div>

      <style>{`
        .poker-page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: linear-gradient(180deg, #0d0d1a 0%, #1a0a0a 50%, #0d0d1a 100%);
          position: relative;
          overflow: hidden;
        }

        .casino-bg {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }

        .spotlight {
          position: absolute;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          filter: blur(100px);
          opacity: 0.15;
        }

        .spotlight-1 {
          background: radial-gradient(circle, #ffd700 0%, transparent 70%);
          top: -200px;
          left: 20%;
          animation: float 8s ease-in-out infinite;
        }

        .spotlight-2 {
          background: radial-gradient(circle, #ff4444 0%, transparent 70%);
          bottom: -200px;
          right: 20%;
          animation: float 8s ease-in-out infinite reverse;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(30px); }
        }

        .poker-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 2rem;
          background: rgba(0, 0, 0, 0.5);
          border-bottom: 2px solid var(--gold);
          position: relative;
          z-index: 10;
        }

        .header-left, .header-right {
          display: flex;
          flex-direction: column;
          align-items: center;
          min-width: 80px;
        }

        .round-label, .timer-label {
          font-size: 0.65rem;
          color: var(--text-muted);
          letter-spacing: 0.15em;
        }

        .round-value, .timer-value {
          font-family: var(--font-display);
          font-size: 2rem;
          font-weight: 900;
          color: var(--gold);
        }

        .timer-value.danger {
          color: var(--neon-red);
          animation: pulse 0.5s infinite;
        }

        .header-center {
          text-align: center;
        }

        .header-center h1 {
          font-size: 1.75rem;
          letter-spacing: 0.1em;
          text-shadow: 0 0 30px var(--gold-glow);
        }

        .ai-indicator {
          display: inline-block;
          margin-top: 0.25rem;
          padding: 0.2rem 0.5rem;
          background: var(--neon-green);
          color: var(--bg-void);
          font-size: 0.6rem;
          font-weight: 700;
          border-radius: var(--radius-sm);
        }

        .table-wrapper {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
          position: relative;
          z-index: 5;
        }

        .poker-table {
          position: relative;
          width: min(800px, 90vw);
          height: min(450px, 55vh);
        }

        .table-felt {
          position: absolute;
          inset: 0;
          background: 
            radial-gradient(ellipse at center, #1a5c3a 0%, #0d3d24 60%, #072818 100%);
          border-radius: 50%;
          border: 12px solid #2d1810;
          box-shadow: 
            inset 0 0 60px rgba(0, 0, 0, 0.5),
            0 0 0 4px #8b4513,
            0 0 0 8px #5c3317,
            0 20px 60px rgba(0, 0, 0, 0.8);
          overflow: visible;
        }

        .table-rail {
          position: absolute;
          inset: -20px;
          border-radius: 50%;
          border: 20px solid;
          border-color: #3d2817 #5c3a24 #2d1810 #4a2f1c;
          pointer-events: none;
        }

        .table-logo {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          text-align: center;
          opacity: 0.15;
        }

        .logo-text {
          display: block;
          font-family: var(--font-display);
          font-size: 2.5rem;
          font-weight: 900;
          color: var(--gold);
          letter-spacing: 0.2em;
        }

        .logo-subtitle {
          font-family: var(--font-display);
          font-size: 1.25rem;
          color: var(--gold);
          letter-spacing: 0.3em;
        }

        .dealer-area {
          position: absolute;
          top: 15%;
          left: 50%;
          transform: translateX(-50%);
        }

        .target-indicator {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0.75rem 2rem;
          background: rgba(0, 0, 0, 0.6);
          border: 2px solid var(--gold);
          border-radius: var(--radius-xl);
          animation: glow 2s ease-in-out infinite;
        }

        @keyframes glow {
          0%, 100% { box-shadow: 0 0 10px var(--gold-glow); }
          50% { box-shadow: 0 0 25px var(--gold-glow); }
        }

        .target-crown {
          font-size: 1.5rem;
        }

        .target-name {
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--gold);
        }

        .target-label {
          font-size: 0.6rem;
          color: var(--text-muted);
          letter-spacing: 0.2em;
        }

        .center-card {
          position: absolute;
          top: 35%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 5;
        }

        .question-card {
          padding: 1rem 2rem;
          background: rgba(0, 0, 0, 0.8);
          border: 1px solid var(--border-gold);
          border-radius: var(--radius-md);
          text-align: center;
          max-width: 350px;
        }

        .card-label {
          display: block;
          font-size: 0.6rem;
          color: var(--text-muted);
          letter-spacing: 0.15em;
          margin-bottom: 0.5rem;
        }

        .card-text {
          font-size: 1rem;
          font-style: italic;
          color: var(--text-primary);
          margin: 0;
        }

        .player-seat {
          position: absolute;
          transform: translate(-50%, -50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.25rem;
          z-index: 10;
        }

        .seat-chip-stack {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          padding: 0.25rem 0.5rem;
          background: rgba(0, 0, 0, 0.7);
          border-radius: var(--radius-sm);
          font-size: 0.75rem;
        }

        .chip-icon {
          font-size: 0.875rem;
        }

        .chip-count {
          font-family: var(--font-display);
          font-weight: 700;
          color: var(--gold);
        }

        .seat-avatar {
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #2a2a3a 0%, #1a1a25 100%);
          border: 3px solid var(--border-subtle);
          border-radius: 50%;
          font-size: 1.5rem;
          position: relative;
          transition: all 0.3s ease;
        }

        .player-seat.target .seat-avatar {
          border-color: var(--gold);
          box-shadow: 0 0 20px var(--gold-glow);
        }

        .player-seat.you .seat-avatar {
          border-color: var(--neon-cyan);
          box-shadow: 0 0 15px rgba(0, 245, 255, 0.3);
        }

        .crown-badge {
          position: absolute;
          top: -8px;
          right: -8px;
          font-size: 1rem;
        }

        .seat-name {
          font-size: 0.75rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .you-tag {
          font-size: 0.5rem;
          padding: 0.1rem 0.3rem;
          background: var(--neon-cyan);
          color: var(--bg-void);
          border-radius: var(--radius-sm);
          font-weight: 700;
        }

        .bet-chip {
          position: absolute;
          bottom: -25px;
          padding: 0.2rem 0.5rem;
          border-radius: var(--radius-sm);
          font-size: 0.6rem;
          font-weight: 700;
          white-space: nowrap;
        }

        .bet-chip.A {
          background: var(--neon-cyan);
          color: var(--bg-void);
        }

        .bet-chip.B {
          background: var(--neon-pink);
          color: white;
        }

        .action-panel {
          position: relative;
          z-index: 20;
          padding: 1.5rem;
          margin: 0 1rem 1rem;
          border-top: 2px solid var(--gold);
        }

        .answer-section, .waiting-section, .betting-section, .gameover-section {
          text-align: center;
        }

        .answer-section h3 {
          margin-bottom: 0.5rem;
        }

        .answer-section .hint {
          color: var(--text-muted);
          font-size: 0.875rem;
          margin-bottom: 1rem;
        }

        .answer-section textarea {
          width: 100%;
          max-width: 500px;
          height: 80px;
          resize: none;
          margin-bottom: 1rem;
        }

        .waiting-section {
          padding: 1rem;
        }

        .pulse-loader {
          width: 50px;
          height: 50px;
          border: 4px solid var(--border-subtle);
          border-top-color: var(--gold);
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto 1rem;
        }

        .pulse-loader.ai {
          border-top-color: var(--neon-green);
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .answer-cards {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .answer-card {
          flex: 1;
          max-width: 280px;
          padding: 1.25rem;
          background: var(--bg-card);
          border: 2px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          text-align: left;
        }

        .answer-card:hover:not(:disabled) {
          transform: translateY(-4px);
        }

        .answer-card.card-a:hover:not(:disabled),
        .answer-card.card-a.selected {
          border-color: var(--neon-cyan);
          box-shadow: 0 0 20px rgba(0, 245, 255, 0.3);
        }

        .answer-card.card-b:hover:not(:disabled),
        .answer-card.card-b.selected {
          border-color: var(--neon-pink);
          box-shadow: 0 0 20px rgba(255, 0, 170, 0.3);
        }

        .answer-card.correct {
          border-color: var(--neon-green) !important;
          box-shadow: 0 0 30px rgba(0, 255, 136, 0.4) !important;
        }

        .answer-card.wrong {
          border-color: var(--neon-red) !important;
          opacity: 0.6;
        }

        .card-badge {
          display: inline-block;
          width: 28px;
          height: 28px;
          line-height: 28px;
          text-align: center;
          font-family: var(--font-display);
          font-weight: 900;
          border-radius: 50%;
          margin-bottom: 0.75rem;
        }

        .card-a .card-badge {
          background: var(--neon-cyan);
          color: var(--bg-void);
        }

        .card-b .card-badge {
          background: var(--neon-pink);
          color: white;
        }

        .card-answer {
          font-size: 1rem;
          line-height: 1.5;
          margin: 0;
          min-height: 48px;
        }

        .reveal-tag {
          position: absolute;
          top: -10px;
          right: 1rem;
          padding: 0.3rem 0.75rem;
          border-radius: var(--radius-xl);
          font-size: 0.7rem;
          font-weight: 700;
        }

        .reveal-tag.human {
          background: var(--neon-green);
          color: var(--bg-void);
        }

        .reveal-tag.clone {
          background: var(--neon-red);
          color: white;
        }

        .vs-badge {
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 900;
          color: var(--text-muted);
          padding: 0.5rem;
        }

        .bet-controls {
          max-width: 400px;
          margin: 0 auto;
        }

        .bet-slider-row {
          margin-bottom: 1rem;
        }

        .bet-label {
          display: block;
          font-size: 0.7rem;
          color: var(--text-muted);
          letter-spacing: 0.1em;
          margin-bottom: 0.5rem;
        }

        .slider-container {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .bet-value {
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--gold);
          min-width: 80px;
        }

        .slider-container input[type="range"] {
          flex: 1;
          height: 8px;
          -webkit-appearance: none;
          background: linear-gradient(90deg, var(--neon-cyan), var(--neon-pink));
          border-radius: 4px;
          outline: none;
        }

        .slider-container input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 20px;
          height: 20px;
          background: var(--gold);
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 0 10px var(--gold-glow);
        }

        .bet-button {
          width: 100%;
        }

        .bet-button.chip-fly {
          animation: chipFly 0.5s ease;
        }

        @keyframes chipFly {
          0% { transform: scale(1); }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }

        .target-message, .reveal-message {
          padding: 1rem;
        }

        .target-message .icon {
          font-size: 2rem;
          display: block;
          margin-bottom: 0.5rem;
        }

        .reveal-spinner {
          width: 60px;
          height: 60px;
          border: 4px solid var(--border-subtle);
          border-top-color: var(--gold);
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
          margin: 0 auto 1rem;
        }

        .gameover-section h2 {
          font-size: 2rem;
          margin-bottom: 1.5rem;
        }

        .final-leaderboard {
          max-width: 400px;
          margin: 0 auto 1.5rem;
        }

        .leaderboard-row {
          display: flex;
          align-items: center;
          padding: 0.75rem 1rem;
          background: var(--bg-card);
          border-radius: var(--radius-md);
          margin-bottom: 0.5rem;
        }

        .leaderboard-row.winner {
          background: linear-gradient(135deg, rgba(255, 215, 0, 0.2), transparent);
          border: 2px solid var(--gold);
        }

        .leaderboard-row .rank {
          width: 40px;
          font-family: var(--font-display);
          font-weight: 700;
          color: var(--gold);
        }

        .leaderboard-row .name {
          flex: 1;
          font-weight: 600;
        }

        .leaderboard-row .chips {
          font-family: var(--font-display);
          color: var(--gold);
        }

        .winner-title {
          font-size: 1.25rem;
        }

        .winner-title .gold {
          color: var(--gold);
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }

        @media (max-width: 768px) {
          .poker-table {
            width: 95vw;
            height: 300px;
          }

          .seat-avatar {
            width: 40px;
            height: 40px;
            font-size: 1.25rem;
          }

          .answer-cards {
            flex-direction: column;
          }

          .answer-card {
            max-width: 100%;
          }

          .vs-badge {
            padding: 0.25rem;
          }
        }
      `}</style>
    </div>
  )
}
