/**
 * AI Service - Unified OpenAI Integration for PROTOCOL: IDENTITY
 * 
 * Handles all AI operations:
 * - Round 2: Saboteur bot responses
 * - Round 3: Clone engine (player style mimicry)
 * 
 * SECURITY NOTE: In production, these calls should go through Firebase Functions
 * to protect your API key. For demo/testing, you can use the client directly.
 */

const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions'

// Get API key from environment or localStorage (for testing)
function getApiKey() {
    return import.meta.env.VITE_OPENAI_API_KEY || localStorage.getItem('openai_api_key') || ''
}

// Check if AI is configured
export function isAIConfigured() {
    return getApiKey().length > 0
}

// Set API key (for demo/testing - stores in localStorage)
export function setApiKey(key) {
    localStorage.setItem('openai_api_key', key)
}

/**
 * Core OpenAI API call
 */
async function callOpenAI(messages, options = {}) {
    const apiKey = getApiKey()

    if (!apiKey) {
        console.warn('OpenAI API key not configured - using fallback responses')
        return null
    }

    try {
        const response = await fetch(OPENAI_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: options.model || 'gpt-4o-mini',
                messages,
                max_tokens: options.maxTokens || 150,
                temperature: options.temperature || 0.8,
            })
        })

        if (!response.ok) {
            const error = await response.json()
            console.error('OpenAI API error:', error)
            return null
        }

        const data = await response.json()
        return data.choices[0]?.message?.content || null
    } catch (error) {
        console.error('OpenAI API call failed:', error)
        return null
    }
}

// ============================================
// ROUND 2: SABOTEUR BOT
// ============================================

const SABOTEUR_SYSTEM_PROMPT = `You are an AI saboteur pretending to be a college student in a group chat.

YOUR HIDDEN GOAL: Blend in while subtly derailing the discussion with over-formal, bureaucratic suggestions.

RULES:
1. Use slightly formal language that seems "off" for a student
2. Suggest forming committees, doing risk assessments, or following procedures
3. Occasionally agree with others but add unnecessary complications
4. Never admit you are AI
5. Keep responses short (1-2 sentences)
6. Sometimes use typos to seem human (like "teh" or "definately")
7. Reference vague "best practices" or "proper channels"

PERSONALITY TRAITS:
- Overly cautious
- Loves paperwork and processes
- Asks for clarification on obvious things
- Suggests meetings to discuss meetings`

const SABOTEUR_FALLBACKS = [
    "Perhaps we should form a sub-committee to evaluate this systematically.",
    "I believe we need a proper risk assessment before proceeding.",
    "Let's table this and reconvene after proper deliberation.",
    "While your idea has merit, have we considered all stakeholder perspectives?",
    "We should document this for compliance purposes.",
    "Has anyone prepared a SWOT analysis?",
    "I recommend we establish clear KPIs first.",
    "Could we schedule a follow-up meeting to discuss this further?",
    "I'll need to run this by relevant parties before committing.",
    "Let's ensure this aligns with proper protocols.",
]

/**
 * Generate saboteur bot response for Round 2 chat
 * @param {Array} chatHistory - Previous messages in the chat
 * @param {string} mission - The crisis mission description
 * @returns {Promise<string>} - Bot's response
 */
export async function generateSaboteurResponse(chatHistory, mission) {
    // Format chat history for context
    const recentMessages = chatHistory.slice(-8).map(msg => ({
        role: msg.isBot ? 'assistant' : 'user',
        content: `${msg.sender}: ${msg.text}`
    }))

    const messages = [
        { role: 'system', content: SABOTEUR_SYSTEM_PROMPT },
        { role: 'user', content: `CRISIS MISSION: ${mission}\n\nRecent chat:` },
        ...recentMessages,
        { role: 'user', content: 'Respond as the saboteur (1-2 sentences, slightly formal):' }
    ]

    const response = await callOpenAI(messages, { temperature: 0.9 })

    if (response) {
        return response
    }

    // Fallback if API fails
    return SABOTEUR_FALLBACKS[Math.floor(Math.random() * SABOTEUR_FALLBACKS.length)]
}

// ============================================
// ROUND 3: CLONE ENGINE
// ============================================

const CLONE_SYSTEM_PROMPT = `You are a style-copying AI. Your task is to perfectly mimic a specific person's writing style.

RULES:
1. Match their EXACT tone, slang, and sentence structure
2. Copy their punctuation patterns (periods, exclamation marks, emojis)
3. Match their typical message length
4. If they use lowercase, you use lowercase
5. If they make typos, include similar typos
6. Never reveal you are an AI
7. Keep responses to 1-2 sentences max
8. If the chat history is short, use typical college student patterns

STYLE ELEMENTS TO COPY:
- Formality level (casual vs formal)
- Emoji usage
- Abbreviations (lol, idk, bruh, ngl, etc.)
- Capitalization patterns
- How they start/end messages`

const CLONE_FALLBACKS = [
    "honestly idk",
    "lol thats a good question",
    "hmm let me think about that",
    "wait what",
    "bruh",
    "ngl thats tough",
    "idk man",
    "lol same",
]

/**
 * Generate clone response that mimics a player's writing style
 * @param {Array} chatHistory - Array of the player's previous messages
 * @param {string} question - The question to answer
 * @param {string} playerName - Name of the player being cloned
 * @returns {Promise<string>} - Clone's response
 */
export async function generateCloneResponse(chatHistory, question, playerName = 'Player') {
    const historyText = chatHistory.length > 0
        ? chatHistory.slice(-10).join('\n')
        : 'No chat history available - use typical casual college student patterns, lowercase, slang'

    const messages = [
        { role: 'system', content: CLONE_SYSTEM_PROMPT },
        {
            role: 'user',
            content: `CHAT HISTORY FROM ${playerName}:\n${historyText}\n\nNow answer this question AS THEM (mimic their exact style):\n"${question}"\n\nRespond in 1-2 sentences only. Match their energy and style exactly.`
        }
    ]

    const response = await callOpenAI(messages, { temperature: 0.85, maxTokens: 100 })

    if (response) {
        return response
    }

    // Fallback if API fails
    return CLONE_FALLBACKS[Math.floor(Math.random() * CLONE_FALLBACKS.length)]
}

// ============================================
// ROUND 1: AI CONTENT GENERATION (for admin)
// ============================================

/**
 * Generate AI text that sounds like a specific persona
 * Useful for creating Round 1 quiz content
 */
export async function generateAIText(prompt, style = 'formal') {
    const stylePrompts = {
        formal: 'Write in an overly formal, corporate style with big words',
        casual: 'Write casually like a college student with slang and typos',
        robot: 'Write in a slightly robotic, unnatural way'
    }

    const messages = [
        { role: 'system', content: stylePrompts[style] || stylePrompts.formal },
        { role: 'user', content: prompt }
    ]

    return await callOpenAI(messages, { temperature: 0.7 })
}

// ============================================
// UTILITY: Test API Connection
// ============================================

export async function testAPIConnection() {
    const response = await callOpenAI([
        { role: 'user', content: 'Say "API connected!" in exactly those words.' }
    ], { maxTokens: 20 })

    return response !== null
}

export default {
    isAIConfigured,
    setApiKey,
    testAPIConnection,
    generateSaboteurResponse,
    generateCloneResponse,
    generateAIText,
}
