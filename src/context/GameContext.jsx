import { createContext, useContext, useReducer, useEffect } from 'react'

// Initial game state
const initialState = {
    // Player info
    player: {
        id: null,
        name: '',
        chips: 1000, // Round 3 starting chips
        score: 0,    // Round 1 score
    },

    // Current game phase
    phase: 'lobby', // 'lobby' | 'round1' | 'round2' | 'round3' | 'results'

    // Round 1 state
    round1: {
        currentQuestion: 0,
        totalQuestions: 20,
        answers: [],
        timePerQuestion: 10, // seconds
    },

    // Round 2 state
    round2: {
        roomCode: null,
        players: [],
        messages: [],
        votedFor: null,
        timeRemaining: 600, // 10 minutes
    },

    // Round 3 state
    round3: {
        players: [],
        currentTarget: null,
        currentQuestion: '',
        bets: {},
        round: 0,
        totalRounds: 6,
    },

    // Admin state
    isAdmin: false,
}

// Action types
const ACTIONS = {
    SET_PLAYER: 'SET_PLAYER',
    SET_PHASE: 'SET_PHASE',
    UPDATE_CHIPS: 'UPDATE_CHIPS',
    UPDATE_SCORE: 'UPDATE_SCORE',
    SET_ROUND1_STATE: 'SET_ROUND1_STATE',
    SET_ROUND2_STATE: 'SET_ROUND2_STATE',
    SET_ROUND3_STATE: 'SET_ROUND3_STATE',
    ADD_MESSAGE: 'ADD_MESSAGE',
    PLACE_BET: 'PLACE_BET',
    RESET_GAME: 'RESET_GAME',
}

// Reducer
function gameReducer(state, action) {
    switch (action.type) {
        case ACTIONS.SET_PLAYER:
            return { ...state, player: { ...state.player, ...action.payload } }

        case ACTIONS.SET_PHASE:
            return { ...state, phase: action.payload }

        case ACTIONS.UPDATE_CHIPS:
            return {
                ...state,
                player: { ...state.player, chips: state.player.chips + action.payload }
            }

        case ACTIONS.UPDATE_SCORE:
            return {
                ...state,
                player: { ...state.player, score: state.player.score + action.payload }
            }

        case ACTIONS.SET_ROUND1_STATE:
            return { ...state, round1: { ...state.round1, ...action.payload } }

        case ACTIONS.SET_ROUND2_STATE:
            return { ...state, round2: { ...state.round2, ...action.payload } }

        case ACTIONS.SET_ROUND3_STATE:
            return { ...state, round3: { ...state.round3, ...action.payload } }

        case ACTIONS.ADD_MESSAGE:
            return {
                ...state,
                round2: {
                    ...state.round2,
                    messages: [...state.round2.messages, action.payload]
                }
            }

        case ACTIONS.PLACE_BET:
            return {
                ...state,
                round3: {
                    ...state.round3,
                    bets: { ...state.round3.bets, [state.player.id]: action.payload }
                }
            }

        case ACTIONS.RESET_GAME:
            return { ...initialState, player: state.player }

        default:
            return state
    }
}

// Context
const GameContext = createContext(null)

// Provider component
export function GameProvider({ children }) {
    const [state, dispatch] = useReducer(gameReducer, initialState)

    // Generate player ID on mount
    useEffect(() => {
        const storedId = localStorage.getItem('playerId')
        const storedName = localStorage.getItem('playerName')

        if (storedId) {
            dispatch({ type: ACTIONS.SET_PLAYER, payload: { id: storedId, name: storedName || '' } })
        } else {
            const newId = `player_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
            localStorage.setItem('playerId', newId)
            dispatch({ type: ACTIONS.SET_PLAYER, payload: { id: newId } })
        }
    }, [])

    // Action creators
    const actions = {
        setPlayer: (data) => {
            if (data.name) localStorage.setItem('playerName', data.name)
            dispatch({ type: ACTIONS.SET_PLAYER, payload: data })
        },

        setPhase: (phase) => dispatch({ type: ACTIONS.SET_PHASE, payload: phase }),

        updateChips: (amount) => dispatch({ type: ACTIONS.UPDATE_CHIPS, payload: amount }),

        updateScore: (amount) => dispatch({ type: ACTIONS.UPDATE_SCORE, payload: amount }),

        setRound1State: (data) => dispatch({ type: ACTIONS.SET_ROUND1_STATE, payload: data }),

        setRound2State: (data) => dispatch({ type: ACTIONS.SET_ROUND2_STATE, payload: data }),

        setRound3State: (data) => dispatch({ type: ACTIONS.SET_ROUND3_STATE, payload: data }),

        addMessage: (message) => dispatch({ type: ACTIONS.ADD_MESSAGE, payload: message }),

        placeBet: (betData) => dispatch({ type: ACTIONS.PLACE_BET, payload: betData }),

        resetGame: () => dispatch({ type: ACTIONS.RESET_GAME }),
    }

    return (
        <GameContext.Provider value={{ state, ...actions }}>
            {children}
        </GameContext.Provider>
    )
}

// Hook
export function useGame() {
    const context = useContext(GameContext)
    if (!context) {
        throw new Error('useGame must be used within a GameProvider')
    }
    return context
}
