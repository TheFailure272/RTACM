// Firebase Configuration
// Replace with your Firebase project credentials
import { initializeApp } from 'firebase/app'
import { getDatabase, ref, set, get, onValue, push, update, remove } from 'firebase/database'
import { getAuth, signInAnonymously } from 'firebase/auth'

const firebaseConfig = {
    // TODO: Replace with your Firebase config
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "YOUR_API_KEY",
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "your-project.firebaseapp.com",
    databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL || "https://your-project.firebaseio.com",
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "your-project-id",
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "your-project.appspot.com",
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "123456789",
    appId: import.meta.env.VITE_FIREBASE_APP_ID || "your-app-id"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
const database = getDatabase(app)
const auth = getAuth(app)

// Anonymous auth for players
export async function signInPlayer() {
    try {
        const result = await signInAnonymously(auth)
        return result.user
    } catch (error) {
        console.error('Auth error:', error)
        return null
    }
}

// Database helpers
export const db = {
    // Write data
    async write(path, data) {
        const dbRef = ref(database, path)
        await set(dbRef, data)
    },

    // Read data once
    async read(path) {
        const dbRef = ref(database, path)
        const snapshot = await get(dbRef)
        return snapshot.exists() ? snapshot.val() : null
    },

    // Push to list
    async push(path, data) {
        const dbRef = ref(database, path)
        const newRef = push(dbRef)
        await set(newRef, { ...data, id: newRef.key, timestamp: Date.now() })
        return newRef.key
    },

    // Update data
    async update(path, data) {
        const dbRef = ref(database, path)
        await update(dbRef, data)
    },

    // Delete data
    async remove(path) {
        const dbRef = ref(database, path)
        await remove(dbRef)
    },

    // Subscribe to realtime updates
    subscribe(path, callback) {
        const dbRef = ref(database, path)
        return onValue(dbRef, (snapshot) => {
            callback(snapshot.exists() ? snapshot.val() : null)
        })
    }
}

// Game-specific database operations
export const gameDb = {
    // Round 1 - Scores
    async submitScore(playerId, playerName, score) {
        return db.write(`round1/scores/${playerId}`, {
            name: playerName,
            score,
            timestamp: Date.now()
        })
    },

    async getLeaderboard() {
        const scores = await db.read('round1/scores')
        if (!scores) return []
        return Object.values(scores)
            .sort((a, b) => b.score - a.score)
            .slice(0, 50)
    },

    // Round 2 - Chat rooms
    async createRoom(roomCode, players) {
        return db.write(`round2/rooms/${roomCode}`, {
            players,
            messages: [],
            status: 'active',
            createdAt: Date.now()
        })
    },

    async sendMessage(roomCode, message) {
        return db.push(`round2/rooms/${roomCode}/messages`, message)
    },

    subscribeToRoom(roomCode, callback) {
        return db.subscribe(`round2/rooms/${roomCode}`, callback)
    },

    // Round 3 - Poker
    async updatePlayerChips(playerId, chips) {
        return db.update(`round3/players/${playerId}`, { chips })
    },

    async placeBet(playerId, betData) {
        return db.write(`round3/bets/${playerId}`, betData)
    },

    subscribeToPokerTable(callback) {
        return db.subscribe('round3', callback)
    }
}

export { database, auth }
