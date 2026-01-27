import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'
import SoundManager from '../services/soundManager'

// 20 questions for Round 1
const QUESTIONS = [
  {
    type: 'text', question: 'Which text was written by a HUMAN?',
    optionA: 'Bro, are we going to the canteen? I\'m starving.',
    optionB: 'I am desirous of consuming nutrition at the cafeteria.',
    correct: 'A', category: 'CHAT'
  },
  {
    type: 'text', question: 'Which breakup text is REAL?',
    optionA: 'I think we need to talk. This isn\'t working anymore.',
    optionB: 'ngl this isn\'t it anymore. we should end things',
    correct: 'B', category: 'DRAMA'
  },
  {
    type: 'text', question: 'Which exam excuse is AI-written?',
    optionA: 'sir my laptop died and i lost everything please extend',
    optionB: 'Due to unforeseen technical difficulties, I respectfully request an extension.',
    correct: 'B', category: 'EMAIL'
  },
  {
    type: 'text', question: 'Which tweet is from a real student?',
    optionA: 'the WiFi in this building is actually criminal',
    optionB: 'The inconsistency of wireless connectivity is truly problematic.',
    correct: 'A', category: 'TWEET'
  },
  {
    type: 'text', question: 'Which is the AI food review?',
    optionA: 'The biryani was mid tbh, rice was dry',
    optionB: 'The rice preparation exhibited suboptimal moisture levels.',
    correct: 'B', category: 'REVIEW'
  },
  {
    type: 'text', question: 'Which Tinder bio is AI-generated?',
    optionA: 'just here to see what happens lol',
    optionB: 'Seeking meaningful connections and shared experiences.',
    correct: 'B', category: 'DATING'
  },
  {
    type: 'text', question: 'Which complaint is from a real person?',
    optionA: 'this prof literally speed runs the slides',
    optionB: 'The instructor demonstrates the material at an expedited pace.',
    correct: 'A', category: 'RANT'
  },
  {
    type: 'text', question: 'Which is the AI-written excuse?',
    optionA: 'I overslept because my alarm didn\'t go off',
    optionB: 'My circadian rhythm optimization system malfunctioned.',
    correct: 'B', category: 'EXCUSE'
  },
  {
    type: 'text', question: 'Which group chat message is AI?',
    optionA: 'anyone got notes for today?',
    optionB: 'Would anyone be willing to share their lecture documentation?',
    correct: 'B', category: 'CHAT'
  },
  {
    type: 'text', question: 'Which movie review is human?',
    optionA: 'mid movie, the ending was so predictable lmao',
    optionB: 'The narrative conclusion demonstrated expected plot trajectories.',
    correct: 'A', category: 'REVIEW'
  },
  {
    type: 'text', question: 'Which Instagram caption is AI?',
    optionA: 'vibes',
    optionB: 'Embracing the ephemeral beauty of this moment.',
    correct: 'B', category: 'SOCIAL'
  },
  {
    type: 'text', question: 'Which complaint email is real?',
    optionA: 'the AC in room 204 has been broken for 3 weeks!!!',
    optionB: 'I wish to formally document the ongoing HVAC malfunction.',
    correct: 'A', category: 'EMAIL'
  },
  {
    type: 'text', question: 'Which is the AI-generated apology?',
    optionA: 'my bad bro, totally forgot',
    optionB: 'I sincerely apologize for my oversight in this matter.',
    correct: 'B', category: 'CHAT'
  },
  {
    type: 'text', question: 'Which LinkedIn post is AI?',
    optionA: 'just finished my internship, learned so much!',
    optionB: 'I am humbled to announce the culmination of my professional development journey.',
    correct: 'B', category: 'LINKEDIN'
  },
  {
    type: 'text', question: 'Which hostel complaint is real?',
    optionA: 'the mess food is actually inedible today',
    optionB: 'The culinary offerings have failed to meet acceptable standards.',
    correct: 'A', category: 'RANT'
  },
  {
    type: 'text', question: 'Which is the AI study group message?',
    optionA: 'can someone explain Q3? im lost',
    optionB: 'Would someone kindly elucidate the third question?',
    correct: 'B', category: 'CHAT'
  },
  {
    type: 'text', question: 'Which meme caption is human?',
    optionA: 'me @ 3am questioning my life choices',
    optionB: 'Experiencing existential contemplation during nocturnal hours.',
    correct: 'A', category: 'MEME'
  },
  {
    type: 'text', question: 'Which party invite is AI?',
    optionA: 'party at my place tonight, byob',
    optionB: 'You are cordially invited to a social gathering at my residence.',
    correct: 'B', category: 'INVITE'
  },
  {
    type: 'text', question: 'Which rejection text is real?',
    optionA: 'sorry im just not looking for anything rn',
    optionB: 'I must respectfully decline due to my current emotional unavailability.',
    correct: 'A', category: 'DRAMA'
  },
  {
    type: 'text', question: 'Which is the AI assignment extension request?',
    optionA: 'please sir one more day, personal issues',
    optionB: 'I humbly request additional time due to unforeseen personal circumstances.',
    correct: 'B', category: 'EMAIL'
  },
]

// Animated number
function AnimatedNumber({ value }) {
  const [display, setDisplay] = useState(0)
  const prevRef = useRef(value)

  useEffect(() => {
    const start = prevRef.current
    const end = value
    const duration = 400
    const startTime = Date.now()

    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const current = Math.round(start + (end - start) * (1 - Math.pow(1 - progress, 3)))
      setDisplay(current)

      if (progress < 1) requestAnimationFrame(animate)
      else prevRef.current = end
    }

    requestAnimationFrame(animate)
  }, [value])

  return <span>{display}</span>
}

export default function Round1() {
  const navigate = useNavigate()
  const { state, updateScore, setPlayer } = useGame()

  const [currentQ, setCurrentQ] = useState(0)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [maxStreak, setMaxStreak] = useState(0)
  const [timeLeft, setTimeLeft] = useState(8)
  const [selected, setSelected] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const [correctCount, setCorrectCount] = useState(0)
  const [shake, setShake] = useState(false)
  const [questionKey, setQuestionKey] = useState(0)

  useEffect(() => {
    if (gameOver || showResult) return

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleAnswer(null)
          return 8
        }
        if (prev <= 3) SoundManager.play('tick')
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [currentQ, showResult, gameOver])

  const handleAnswer = (answer) => {
    if (showResult) return

    setSelected(answer)
    setShowResult(true)

    const question = QUESTIONS[currentQ]
    const isCorrect = answer === question.correct

    if (isCorrect) {
      const points = 50 + timeLeft * 5 + (streak >= 3 ? 50 : 0)
      setScore(prev => prev + points)
      setStreak(prev => {
        const newStreak = prev + 1
        if (newStreak > maxStreak) setMaxStreak(newStreak)
        return newStreak
      })
      setCorrectCount(prev => prev + 1)
      SoundManager.play('correct')
    } else {
      setStreak(0)
      setShake(true)
      setTimeout(() => setShake(false), 400)
      SoundManager.play('wrong')
    }

    setTimeout(() => {
      if (currentQ + 1 >= QUESTIONS.length) {
        setGameOver(true)
        updateScore(score)
        setPlayer({ round1Score: score })
        SoundManager.play('suspense')
      } else {
        setCurrentQ(prev => prev + 1)
        setSelected(null)
        setShowResult(false)
        setTimeLeft(8)
        setQuestionKey(prev => prev + 1)
      }
    }, 1200)
  }

  const question = QUESTIONS[currentQ]
  const progress = ((currentQ + 1) / QUESTIONS.length) * 100

  if (gameOver) {
    const passed = score >= 500
    const accuracy = Math.round((correctCount / QUESTIONS.length) * 100)

    return (
      <div className="round1-page result-page">
        <div className="result-container">
          <div className={`result-card glass-card ${passed ? 'success' : 'fail'}`}>
            <div className="result-icon">{passed ? '🎯' : '💀'}</div>
            <h1>{passed ? 'GAUNTLET CLEARED' : 'ELIMINATED'}</h1>

            <div className="score-reveal">
              <span className="score-label">Final Score</span>
              <span className="score-value"><AnimatedNumber value={score} /></span>
            </div>

            <div className="stats-row">
              <div className="stat">
                <span className="stat-num">{correctCount}/{QUESTIONS.length}</span>
                <span className="stat-label">Correct</span>
              </div>
              <div className="stat">
                <span className="stat-num">{accuracy}%</span>
                <span className="stat-label">Accuracy</span>
              </div>
              <div className="stat">
                <span className="stat-num">{maxStreak}</span>
                <span className="stat-label">Best Streak</span>
              </div>
            </div>

            <p className="result-msg">
              {passed
                ? 'You made the cut. Prepare for the Dead Internet...'
                : 'The machines were too convincing. Better luck next time.'}
            </p>

            <button
              className={`btn ${passed ? 'btn-primary' : 'btn-secondary'} btn-lg`}
              onClick={() => navigate(passed ? '/round2' : '/')}
            >
              {passed ? 'Proceed to Round 2 →' : '← Try Again'}
            </button>
          </div>
        </div>

        <style>{resultStyles}</style>
      </div>
    )
  }

  return (
    <div className={`round1-page ${shake ? 'shake' : ''}`}>
      {/* Header */}
      <header className="game-header">
        <div className="header-left">
          <span className="round-badge badge badge-outline">Round 1</span>
          <h2>Uncanny Gauntlet</h2>
        </div>
        <div className="header-right">
          <div className="score-display chip-display">
            <span>🪙</span>
            <AnimatedNumber value={score} />
          </div>
          {streak >= 3 && (
            <div className="streak-display">
              <span>🔥</span>
              <span>{streak}</span>
            </div>
          )}
        </div>
      </header>

      {/* Progress */}
      <div className="progress-section">
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <span className="progress-label">{currentQ + 1} / {QUESTIONS.length}</span>
      </div>

      {/* Timer */}
      <div className="timer-section">
        <div className={`timer-ring ${timeLeft <= 3 ? 'danger' : ''}`}>
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="42" className="timer-bg" />
            <circle
              cx="50" cy="50" r="42"
              className="timer-arc"
              strokeDasharray={264}
              strokeDashoffset={264 - (264 * timeLeft / 8)}
            />
          </svg>
          <span className="timer-value">{timeLeft}</span>
        </div>
      </div>

      {/* Question */}
      <div className="question-section" key={questionKey}>
        <span className="category-badge badge badge-gold">{question.category}</span>
        <h1 className="question-text">{question.question}</h1>
      </div>

      {/* Options */}
      <div className="options-section">
        <button
          className={`option-btn ${getClass('A')}`}
          onClick={() => handleAnswer('A')}
          disabled={showResult}
        >
          <span className="option-label">A</span>
          <p className="option-text">{question.optionA}</p>
          {showResult && question.correct === 'A' && <span className="correct-mark">✓</span>}
        </button>

        <button
          className={`option-btn ${getClass('B')}`}
          onClick={() => handleAnswer('B')}
          disabled={showResult}
        >
          <span className="option-label">B</span>
          <p className="option-text">{question.optionB}</p>
          {showResult && question.correct === 'B' && <span className="correct-mark">✓</span>}
        </button>
      </div>

      <style>{gameStyles}</style>
    </div>
  )

  function getClass(opt) {
    if (!showResult) return selected === opt ? 'selected' : ''
    if (question.correct === opt) return 'correct'
    if (selected === opt) return 'wrong'
    return ''
  }
}

const gameStyles = `
  .round1-page {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    padding: 1rem;
    background: linear-gradient(180deg, var(--bg-void) 0%, #0a1210 50%, var(--bg-void) 100%);
  }

  .round1-page.shake {
    animation: shake 0.4s ease;
  }

  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20%, 60% { transform: translateX(-5px); }
    40%, 80% { transform: translateX(5px); }
  }

  /* Header */
  .game-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
  }

  .header-left {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .header-left h2 {
    font-size: 1rem;
    color: var(--accent-green);
    letter-spacing: 0.03em;
  }

  .header-right {
    display: flex;
    gap: 0.75rem;
    align-items: center;
  }

  .streak-display {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    padding: 0.5rem 0.875rem;
    background: linear-gradient(135deg, #ff6b35, #f7931e);
    border-radius: var(--radius-full);
    font-family: var(--font-display);
    font-weight: 700;
    color: white;
    animation: streakGlow 1s ease-in-out infinite alternate;
  }

  @keyframes streakGlow {
    from { box-shadow: 0 0 15px rgba(255, 107, 53, 0.4); }
    to { box-shadow: 0 0 25px rgba(255, 107, 53, 0.6); }
  }

  /* Progress */
  .progress-section {
    margin-bottom: 1.5rem;
    position: relative;
  }

  .progress-track {
    height: 6px;
    background: var(--bg-elevated);
    border-radius: 3px;
    overflow: hidden;
  }

  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--accent-green), var(--accent-cyan));
    border-radius: 3px;
    transition: width 0.3s var(--ease-out);
    position: relative;
  }

  .progress-fill::after {
    content: '';
    position: absolute;
    right: 0;
    top: -4px;
    bottom: -4px;
    width: 20px;
    background: var(--accent-cyan);
    filter: blur(8px);
    opacity: 0.6;
  }

  .progress-label {
    position: absolute;
    right: 0;
    top: 12px;
    font-size: 0.7rem;
    color: var(--text-muted);
    font-family: var(--font-display);
  }

  /* Timer */
  .timer-section {
    display: flex;
    justify-content: center;
    margin-bottom: 1.5rem;
  }

  .timer-ring {
    position: relative;
    width: 80px;
    height: 80px;
  }

  .timer-ring svg {
    transform: rotate(-90deg);
  }

  .timer-bg {
    fill: none;
    stroke: var(--bg-elevated);
    stroke-width: 6;
  }

  .timer-arc {
    fill: none;
    stroke: var(--accent-green);
    stroke-width: 6;
    stroke-linecap: round;
    transition: stroke-dashoffset 0.3s linear;
    filter: drop-shadow(0 0 8px var(--accent-green-glow));
  }

  .timer-ring.danger .timer-arc {
    stroke: var(--accent-red);
    filter: drop-shadow(0 0 8px var(--accent-red-glow));
  }

  .timer-value {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--font-display);
    font-size: 2rem;
    font-weight: 900;
    color: var(--text-primary);
  }

  .timer-ring.danger .timer-value {
    color: var(--accent-red);
    animation: pulse 0.5s infinite;
  }

  /* Question */
  .question-section {
    text-align: center;
    margin-bottom: 2rem;
    animation: fadeInUp 0.4s var(--ease-out);
  }

  .category-badge {
    margin-bottom: 1rem;
  }

  .question-text {
    font-size: clamp(1.25rem, 4vw, 1.75rem);
    font-weight: 700;
    color: var(--gold);
    line-height: 1.3;
    text-shadow: 0 0 30px var(--gold-glow);
  }

  /* Options */
  .options-section {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    flex: 1;
  }

  .option-btn {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
    padding: 1.25rem;
    background: var(--bg-card);
    border: 2px solid var(--border-medium);
    border-radius: var(--radius-lg);
    cursor: pointer;
    text-align: left;
    transition: all 0.2s var(--ease-out);
    position: relative;
  }

  .option-btn:hover:not(:disabled) {
    border-color: var(--gold);
    transform: translateX(6px);
    box-shadow: 0 0 30px var(--gold-glow);
  }

  .option-btn.selected {
    border-color: var(--accent-cyan);
    background: rgba(61, 232, 255, 0.08);
  }

  .option-btn.correct {
    border-color: var(--accent-green) !important;
    background: rgba(48, 255, 144, 0.1) !important;
    box-shadow: 0 0 30px var(--accent-green-glow) !important;
  }

  .option-btn.wrong {
    border-color: var(--accent-red) !important;
    background: rgba(255, 64, 96, 0.1) !important;
    animation: shake 0.4s ease;
  }

  .option-label {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    background: var(--bg-elevated);
    border: 2px solid var(--border-medium);
    border-radius: 50%;
    font-family: var(--font-display);
    font-weight: 900;
    color: var(--gold);
    flex-shrink: 0;
    transition: all 0.2s;
  }

  .option-btn:hover:not(:disabled) .option-label {
    border-color: var(--gold);
  }

  .option-btn.correct .option-label {
    background: var(--accent-green);
    border-color: var(--accent-green);
    color: var(--bg-void);
  }

  .option-btn.wrong .option-label {
    background: var(--accent-red);
    border-color: var(--accent-red);
    color: white;
  }

  .option-text {
    margin: 0;
    padding-top: 0.25rem;
    font-size: 1rem;
    line-height: 1.5;
    color: var(--text-primary);
  }

  .correct-mark {
    position: absolute;
    right: 1.25rem;
    top: 50%;
    transform: translateY(-50%);
    font-size: 1.5rem;
    color: var(--accent-green);
    animation: pop 0.3s var(--ease-bounce);
  }

  @keyframes pop {
    0% { transform: translateY(-50%) scale(0); }
    50% { transform: translateY(-50%) scale(1.3); }
    100% { transform: translateY(-50%) scale(1); }
  }

  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(15px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`

const resultStyles = `
  .result-page {
    align-items: center;
    justify-content: center;
    background: radial-gradient(ellipse at center, var(--bg-elevated) 0%, var(--bg-void) 100%);
  }

  .result-container {
    width: 100%;
    max-width: 480px;
    padding: 2rem;
  }

  .result-card {
    padding: 2.5rem;
    text-align: center;
    animation: scaleIn 0.5s var(--ease-out);
  }

  .result-card.success {
    border-color: var(--accent-green);
  }

  .result-card.fail {
    border-color: var(--accent-red);
  }

  .result-icon {
    font-size: 4rem;
    margin-bottom: 1rem;
  }

  .result-card h1 {
    font-size: 1.75rem;
    margin-bottom: 1.5rem;
  }

  .result-card.success h1 {
    color: var(--accent-green);
  }

  .result-card.fail h1 {
    color: var(--accent-red);
  }

  .score-reveal {
    margin-bottom: 1.5rem;
  }

  .score-label {
    display: block;
    font-size: 0.75rem;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.15em;
    margin-bottom: 0.5rem;
  }

  .score-value {
    font-family: var(--font-display);
    font-size: 4rem;
    font-weight: 900;
    color: var(--gold);
    text-shadow: 0 0 40px var(--gold-glow);
    line-height: 1;
  }

  .stats-row {
    display: flex;
    justify-content: center;
    gap: 2rem;
    padding: 1.25rem;
    background: var(--bg-dark);
    border-radius: var(--radius-lg);
    margin-bottom: 1.5rem;
  }

  .stat {
    text-align: center;
  }

  .stat-num {
    display: block;
    font-family: var(--font-display);
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 0.25rem;
  }

  .stat-label {
    font-size: 0.7rem;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }

  .result-msg {
    color: var(--text-secondary);
    margin-bottom: 1.5rem;
    line-height: 1.5;
  }

  .result-card .btn {
    width: 100%;
  }

  @keyframes scaleIn {
    from {
      opacity: 0;
      transform: scale(0.9);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
`
