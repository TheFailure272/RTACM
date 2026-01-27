import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useGame } from '../../context/GameContext'
import { generateSaboteurResponse, isAIConfigured } from '../../services/aiService'
import SoundManager from '../../services/soundManager'

const HUMAN_REPLIES = [
  "yeah that sounds good", "lol idk man", "lets just do it", "anyone have ideas?",
  "wait what if we...", "bruh thats actually smart", "im down for whatever",
  "ok but who's gonna do it?", "facts fr", "nah that wont work", "hmm maybe...",
  "someone call them?", "we gotta figure this out fast", "this is such a mess lol"
]

export default function ChatRoom() {
  const { roomCode } = useParams()
  const navigate = useNavigate()
  const { state, setPlayer } = useGame()

  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [timeLeft, setTimeLeft] = useState(300)
  const [phase, setPhase] = useState('chat')
  const [votedFor, setVotedFor] = useState(null)
  const [showVotes, setShowVotes] = useState(false)
  const [allVotes, setAllVotes] = useState({})
  const [typing, setTyping] = useState(null)
  const [aiEnabled, setAiEnabled] = useState(false)

  const chatRef = useRef(null)
  const historyRef = useRef([])

  const players = [
    { id: '1', name: state.player.name || 'You', isYou: true, avatar: '👤' },
    { id: '2', name: 'Alex', avatar: '🎮' },
    { id: '3', name: 'Jordan', avatar: '📚' },
    { id: '4', name: 'Sam', avatar: '⚡' },
    { id: 'bot', name: 'Casey', isBot: true, avatar: '🎯' },
  ]

  const mission = state.round2?.mission || { title: 'HEADLINER CANCELLED', desc: 'Main performer cancelled' }
  const bot = players.find(p => p.isBot)

  useEffect(() => {
    setAiEnabled(isAIConfigured())
    setMessages([{
      id: 'sys-1', sender: 'MISSION CONTROL', isSystem: true, timestamp: Date.now(),
      text: `🚨 CRISIS: ${mission.title}\n\n${mission.desc || ''}\n\n⚠️ One member is an AI saboteur. Find them!`
    }])
  }, [])

  useEffect(() => {
    chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (phase !== 'chat') return
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) { setPhase('voting'); SoundManager.play('alarm'); return 0 }
        if (prev <= 30) SoundManager.play('tick')
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [phase])

  const formatTime = s => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`

  const sendMessage = async () => {
    if (!input.trim()) return
    const me = players.find(p => p.isYou)
    const msg = { id: `m-${Date.now()}`, sender: me.name, senderId: me.id, avatar: me.avatar, text: input, timestamp: Date.now() }
    setMessages(prev => [...prev, msg])
    historyRef.current.push(msg)
    setInput('')
    SoundManager.play('chipBet')

    // Trigger responses
    await triggerResponses()
  }

  const triggerResponses = async () => {
    const humans = players.filter(p => !p.isYou && !p.isBot)

    // Human responds
    if (Math.random() > 0.4) {
      const responder = humans[Math.floor(Math.random() * humans.length)]
      setTimeout(() => {
        setTyping(responder.name)
        setTimeout(() => {
          setTyping(null)
          const msg = {
            id: `m-${Date.now()}`, sender: responder.name, senderId: responder.id,
            avatar: responder.avatar, text: HUMAN_REPLIES[Math.floor(Math.random() * HUMAN_REPLIES.length)], timestamp: Date.now()
          }
          setMessages(prev => [...prev, msg])
          historyRef.current.push(msg)
        }, 1000 + Math.random() * 700)
      }, 800 + Math.random() * 1500)
    }

    // Bot responds
    if (Math.random() > 0.3) {
      setTimeout(async () => {
        setTyping(bot.name)
        let botText
        if (aiEnabled) {
          botText = await generateSaboteurResponse(historyRef.current, mission.desc || mission.title)
        } else {
          const fallbacks = [
            "Perhaps we should form a sub-committee to evaluate this.",
            "I believe we need proper risk assessment first.",
            "Let's ensure we follow proper protocols here.",
            "Has anyone drafted a contingency plan?",
          ]
          botText = fallbacks[Math.floor(Math.random() * fallbacks.length)]
        }
        setTimeout(() => {
          setTyping(null)
          const msg = { id: `bot-${Date.now()}`, sender: bot.name, senderId: bot.id, avatar: bot.avatar, text: botText, timestamp: Date.now(), isBot: true }
          setMessages(prev => [...prev, msg])
          historyRef.current.push(msg)
        }, 1500 + Math.random() * 800)
      }, 2000 + Math.random() * 2000)
    }
  }

  const vote = (id) => {
    setVotedFor(id)
    SoundManager.play('suspense')
    const chatHistory = historyRef.current.filter(m => m.senderId === players.find(p => p.isYou)?.id).map(m => m.text)
    setPlayer({ chatHistory })

    setTimeout(() => {
      const votes = {}
      players.forEach(p => { if (!p.isYou) votes[p.id] = Math.random() > 0.4 ? bot.id : players[Math.floor(Math.random() * players.length)].id })
      votes[players.find(p => p.isYou).id] = id
      setAllVotes(votes)
      setShowVotes(true)
      setTimeout(() => setPhase('reveal'), 2500)
    }, 2500)
  }

  const getVotes = id => Object.values(allVotes).filter(v => v === id).length
  const mostVoted = players.reduce((a, b) => getVotes(a?.id || '') >= getVotes(b.id) ? a : b, players[0])
  const won = mostVoted?.isBot

  return (
    <div className="chat-room">
      <header className="chat-header">
        <div className="header-info">
          <span className="room-badge">🌐 DEAD INTERNET</span>
          <span className="room-code">ROOM: {roomCode}</span>
        </div>
        <div className={`timer ${timeLeft <= 30 ? 'danger' : ''}`}>
          <span>⏱️</span>
          <span>{formatTime(timeLeft)}</span>
        </div>
      </header>

      {phase === 'chat' && (
        <div className="mission-bar">
          <span>{mission.emoji || '🚨'}</span>
          <span>{mission.title}</span>
          <span className="live-dot">● LIVE</span>
        </div>
      )}

      {phase === 'chat' && (
        <>
          <div className="player-bar">
            {players.map(p => (
              <div key={p.id} className={`player-chip ${p.isYou ? 'you' : ''}`}>
                <span>{p.avatar}</span>
                <span>{p.isYou ? 'You' : p.name}</span>
                {typing === p.name && <span className="typing-dot">...</span>}
              </div>
            ))}
          </div>

          <div className="messages" ref={chatRef}>
            {messages.map(m => (
              <div key={m.id} className={`message ${m.isSystem ? 'system' : m.senderId === players.find(p => p.isYou)?.id ? 'mine' : ''}`}>
                {!m.isSystem && (
                  <div className="msg-meta">
                    <span className="msg-avatar">{m.avatar}</span>
                    <span className="msg-name">{m.sender}</span>
                  </div>
                )}
                <p className="msg-text">{m.text}</p>
              </div>
            ))}
            {typing && (
              <div className="typing-indicator">
                <span>{typing} is typing</span>
                <span className="dots"><span /><span /><span /></span>
              </div>
            )}
          </div>

          <div className="input-bar">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              placeholder="Type a message..."
              maxLength={200}
            />
            <button className="btn btn-primary" onClick={sendMessage} disabled={!input.trim()}>Send →</button>
          </div>
        </>
      )}

      {phase === 'voting' && (
        <div className="voting-phase">
          <div className="vote-header">
            <span className="vote-icon">🔍</span>
            <h2>Who is the saboteur?</h2>
            <p>Choose carefully. Wrong vote = squad elimination!</p>
          </div>

          <div className="vote-grid">
            {players.filter(p => !p.isYou).map(p => (
              <button
                key={p.id}
                className={`vote-card ${votedFor === p.id ? 'selected' : ''}`}
                onClick={() => !votedFor && vote(p.id)}
                disabled={!!votedFor}
              >
                <span className="vote-avatar">{p.avatar}</span>
                <span className="vote-name">{p.name}</span>
                {votedFor === p.id && <span className="vote-badge">YOUR VOTE</span>}
              </button>
            ))}
          </div>

          {votedFor && !showVotes && (
            <div className="vote-waiting">
              <div className="spinner" />
              <p>Counting votes...</p>
            </div>
          )}

          {showVotes && (
            <div className="vote-results">
              {players.map(p => (
                <div key={p.id} className="vote-result-row">
                  <span>{p.avatar}</span>
                  <span className="result-name">{p.name}</span>
                  <div className="result-bar" style={{ width: `${(getVotes(p.id) / players.length) * 100}%` }} />
                  <span className="result-count">{getVotes(p.id)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {phase === 'reveal' && (
        <div className="reveal-phase">
          <div className={`reveal-result ${won ? 'win' : 'lose'}`}>
            <span className="reveal-icon">{won ? '🎉' : '💀'}</span>
            <h2>{won ? 'SABOTEUR EXPOSED!' : 'WRONG TARGET!'}</h2>
            <p>{won ? 'Your squad correctly identified the AI!' : 'You eliminated a human teammate!'}</p>
          </div>

          <div className="reveal-identity glass-card">
            <span className="identity-avatar">{mostVoted?.avatar}</span>
            <span className="identity-name">{mostVoted?.name}</span>
            <span className={`identity-tag ${mostVoted?.isBot ? 'bot' : 'human'}`}>
              {mostVoted?.isBot ? '🤖 AI SABOTEUR' : '👤 HUMAN'}
            </span>
          </div>

          <button
            className={`btn ${won ? 'btn-primary' : 'btn-secondary'} btn-lg`}
            onClick={() => { setPlayer({ round2Passed: won }); navigate('/round3') }}
          >
            {won ? 'Proceed to Final Round →' : 'Spectate the Finale →'}
          </button>
        </div>
      )}

      <style>{styles}</style>
    </div>
  )
}

const styles = `
  .chat-room {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background: linear-gradient(180deg, var(--bg-void) 0%, #0d0a12 50%, var(--bg-void) 100%);
  }

  .chat-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 1.25rem;
    background: var(--bg-card);
    border-bottom: 1px solid var(--accent-magenta);
  }

  .room-badge {
    display: block;
    font-family: var(--font-display);
    font-size: 0.875rem;
    color: var(--accent-magenta);
    margin-bottom: 0.125rem;
  }

  .room-code {
    font-size: 0.65rem;
    color: var(--text-muted);
    letter-spacing: 0.1em;
  }

  .timer {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    background: var(--bg-elevated);
    border: 2px solid var(--gold);
    border-radius: var(--radius-full);
    font-family: var(--font-display);
    font-weight: 700;
    color: var(--gold);
    box-shadow: 0 0 20px var(--gold-glow);
  }

  .timer.danger {
    border-color: var(--accent-red);
    color: var(--accent-red);
    box-shadow: 0 0 20px var(--accent-red-glow);
    animation: pulse 0.5s infinite;
  }

  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.03); }
  }

  .mission-bar {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    padding: 0.75rem;
    background: rgba(233, 48, 255, 0.08);
    border-bottom: 1px solid rgba(233, 48, 255, 0.2);
    font-size: 0.875rem;
  }

  .live-dot {
    color: var(--accent-red);
    font-size: 0.7rem;
    animation: blink 1s infinite;
  }

  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; }
  }

  .player-bar {
    display: flex;
    gap: 0.5rem;
    padding: 0.75rem 1rem;
    background: var(--bg-dark);
    border-bottom: 1px solid var(--border-subtle);
    overflow-x: auto;
  }

  .player-chip {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    padding: 0.375rem 0.75rem;
    background: var(--bg-card);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-full);
    font-size: 0.75rem;
    white-space: nowrap;
  }

  .player-chip.you {
    border-color: var(--accent-cyan);
    background: rgba(61, 232, 255, 0.08);
  }

  .typing-dot {
    color: var(--accent-green);
    animation: pulse 0.5s infinite;
  }

  .messages {
    flex: 1;
    overflow-y: auto;
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .message {
    max-width: 80%;
    padding: 0.875rem 1rem;
    background: var(--bg-card);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-lg);
    animation: slideIn 0.3s var(--ease-out);
  }

  @keyframes slideIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .message.mine {
    align-self: flex-end;
    background: rgba(61, 232, 255, 0.1);
    border-color: var(--accent-cyan);
  }

  .message.system {
    align-self: center;
    max-width: 90%;
    background: rgba(233, 48, 255, 0.1);
    border-color: var(--accent-magenta);
    text-align: center;
    white-space: pre-line;
  }

  .msg-meta {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.5rem;
  }

  .msg-avatar { font-size: 1rem; }
  .msg-name { font-size: 0.75rem; font-weight: 600; color: var(--gold); }
  .msg-text { margin: 0; line-height: 1.5; font-size: 0.95rem; }

  .typing-indicator {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem;
    color: var(--text-muted);
    font-size: 0.875rem;
    font-style: italic;
  }

  .dots {
    display: flex;
    gap: 3px;
  }

  .dots span {
    width: 5px;
    height: 5px;
    background: var(--accent-cyan);
    border-radius: 50%;
    animation: bounce 1.4s ease-in-out infinite;
  }

  .dots span:nth-child(2) { animation-delay: 0.2s; }
  .dots span:nth-child(3) { animation-delay: 0.4s; }

  @keyframes bounce {
    0%, 80%, 100% { transform: translateY(0); }
    40% { transform: translateY(-5px); }
  }

  .input-bar {
    display: flex;
    gap: 0.75rem;
    padding: 1rem;
    background: var(--bg-card);
    border-top: 1px solid var(--border-subtle);
  }

  .input-bar input {
    flex: 1;
  }

  .input-bar .btn {
    white-space: nowrap;
  }

  /* Voting Phase */
  .voting-phase, .reveal-phase {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 2rem;
    text-align: center;
  }

  .vote-header {
    margin-bottom: 2rem;
  }

  .vote-icon {
    font-size: 3rem;
    display: block;
    margin-bottom: 1rem;
  }

  .vote-header h2 {
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
    color: var(--gold);
  }

  .vote-header p {
    color: var(--accent-red);
    font-size: 0.9rem;
  }

  .vote-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
    margin-bottom: 2rem;
    max-width: 400px;
  }

  .vote-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    padding: 1.5rem;
    background: var(--bg-card);
    border: 2px solid var(--border-medium);
    border-radius: var(--radius-lg);
    cursor: pointer;
    transition: all 0.2s var(--ease-out);
    position: relative;
  }

  .vote-card:hover:not(:disabled) {
    border-color: var(--accent-red);
    transform: translateY(-4px);
    box-shadow: 0 10px 30px rgba(255, 64, 96, 0.2);
  }

  .vote-card.selected {
    border-color: var(--accent-red);
    background: rgba(255, 64, 96, 0.1);
    box-shadow: 0 0 30px var(--accent-red-glow);
  }

  .vote-avatar { font-size: 2.5rem; }
  .vote-name { font-weight: 600; }

  .vote-badge {
    position: absolute;
    top: -8px;
    right: -8px;
    padding: 0.25rem 0.5rem;
    background: var(--accent-red);
    color: white;
    font-size: 0.55rem;
    font-weight: 700;
    border-radius: var(--radius-sm);
  }

  .vote-waiting {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
  }

  .vote-results {
    width: 100%;
    max-width: 400px;
    margin-bottom: 1.5rem;
  }

  .vote-result-row {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem;
    background: var(--bg-card);
    border-radius: var(--radius-md);
    margin-bottom: 0.5rem;
  }

  .result-name { flex: 1; text-align: left; font-weight: 500; }
  
  .result-bar {
    height: 6px;
    background: linear-gradient(90deg, var(--accent-magenta), var(--accent-cyan));
    border-radius: 3px;
    transition: width 0.5s var(--ease-out);
  }

  .result-count {
    min-width: 1.5rem;
    text-align: right;
    font-family: var(--font-display);
    font-weight: 700;
    color: var(--gold);
  }

  /* Reveal Phase */
  .reveal-result {
    margin-bottom: 2rem;
  }

  .reveal-icon {
    font-size: 4rem;
    display: block;
    margin-bottom: 1rem;
  }

  .reveal-result.win h2 { color: var(--accent-green); }
  .reveal-result.lose h2 { color: var(--accent-red); }

  .reveal-result p {
    color: var(--text-secondary);
  }

  .reveal-identity {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
    padding: 2rem 3rem;
    margin-bottom: 2rem;
    border-color: var(--gold);
  }

  .identity-avatar {
    font-size: 4rem;
  }

  .identity-name {
    font-size: 1.5rem;
    font-weight: 700;
  }

  .identity-tag {
    padding: 0.5rem 1.25rem;
    border-radius: var(--radius-full);
    font-weight: 700;
    font-size: 0.8rem;
  }

  .identity-tag.bot {
    background: var(--accent-red);
    color: white;
  }

  .identity-tag.human {
    background: var(--accent-green);
    color: var(--bg-void);
  }

  .reveal-phase .btn {
    min-width: 280px;
  }
`
