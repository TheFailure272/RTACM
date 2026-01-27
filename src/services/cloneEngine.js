// Clone Engine - No training required!
// Uses GPT-4o to mimic player's writing style based on chat history

const CLONE_SYSTEM_PROMPT = `You are a style-mimicking AI. Your task is to impersonate a specific person based on their chat history.

RULES:
1. Match their exact tone, slang, and sentence structure
2. Use similar punctuation patterns (periods, exclamation marks, emojis)
3. Match their typical message length
4. If they use lowercase, you use lowercase
5. If they make typos, occasionally include similar typos
6. If their history is short, hallucinate a believable backstory based on college student stereotypes
7. NEVER reveal you are an AI
8. Keep responses to 1-2 sentences max`

/**
 * Generate a clone response that mimics a player's writing style
 * @param {string[]} chatHistory - Array of the player's previous messages
 * @param {string} question - The question to answer
 * @returns {Promise<string>} - The clone's response
 */
export async function generateCloneResponse(chatHistory, question) {
    const historyText = chatHistory.length > 0
        ? chatHistory.slice(-10).join('\n') // Last 10 messages
        : 'No chat history available - use typical college student patterns'

    const prompt = `CHAT HISTORY FROM THIS PERSON:
${historyText}

Now, answer this question AS THEM (mimic their exact style):
"${question}"

Reply in 1-2 sentences only. Match their energy exactly.`

    // This will be called via Firebase Function in production
    // For now, return a mock response
    return callCloneAPI(prompt)
}

/**
 * Call the clone API (via Firebase Function for security)
 */
async function callCloneAPI(prompt) {
    try {
        // In production, this calls your Firebase Function
        const response = await fetch('/api/clone', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                systemPrompt: CLONE_SYSTEM_PROMPT,
                userPrompt: prompt
            })
        })

        if (!response.ok) throw new Error('Clone API failed')

        const data = await response.json()
        return data.response
    } catch (error) {
        console.error('Clone generation error:', error)
        // Fallback: return a generic response
        return generateFallbackResponse()
    }
}

/**
 * Fallback responses if API fails
 */
function generateFallbackResponse() {
    const fallbacks = [
        "honestly idk",
        "lol thats a good question",
        "hmm let me think about that",
        "wait what",
        "bruh"
    ]
    return fallbacks[Math.floor(Math.random() * fallbacks.length)]
}

/**
 * Poker questions for Round 3
 */
export const POKER_QUESTIONS = [
    "What is your biggest fear?",
    "Why did you skip the 8 AM lecture today?",
    "Describe your ideal weekend in one sentence.",
    "What's the most embarrassing thing you've done on campus?",
    "If you could have any superpower, what would it be?",
    "What do you think about pineapple on pizza?",
    "Describe your relationship status in three words.",
    "What's the worst excuse you've given a professor?",
    "If you were a flavor of ice cream, which would you be?",
    "What keeps you up at night?",
    "Describe your coding style in one word.",
    "What's the first thing you do when you wake up?",
    "If you could time travel, where would you go?",
    "What's your hot take on college life?",
    "Describe your last meal in dramatic detail."
]

/**
 * Get a random question for the poker round
 */
export function getRandomQuestion(usedQuestions = []) {
    const available = POKER_QUESTIONS.filter(q => !usedQuestions.includes(q))
    if (available.length === 0) return POKER_QUESTIONS[0]
    return available[Math.floor(Math.random() * available.length)]
}
