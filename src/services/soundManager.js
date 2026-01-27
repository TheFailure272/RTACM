// Sound Manager using Howler.js
// Provides casino-style audio feedback for game events

import { Howl } from 'howler'

// Sound effects (will use free sounds or generate placeholders)
const sounds = {
    // Chip sounds
    chipBet: null,    // Betting chips
    chipWin: null,    // Winning chips
    chipLose: null,   // Losing chips

    // Card/Reveal sounds
    cardFlip: null,   // Answer reveal
    suspense: null,   // Building tension

    // Feedback sounds
    correct: null,    // Correct answer
    wrong: null,      // Wrong answer (glitch)
    tick: null,       // Timer tick
    alarm: null,      // Time's up

    // Ambient
    ambient: null,    // Background casino ambience
}

// Initialize sounds (lazy loading)
function initSound(key, src, options = {}) {
    if (!sounds[key]) {
        sounds[key] = new Howl({
            src: [src],
            volume: options.volume || 0.5,
            loop: options.loop || false,
            preload: true,
        })
    }
    return sounds[key]
}

// Sound manager API
export const SoundManager = {
    // Mute state
    _muted: false,

    // Toggle mute
    toggleMute() {
        this._muted = !this._muted
        Howler.mute(this._muted)
        return this._muted
    },

    isMuted() {
        return this._muted
    },

    // Play a sound effect
    play(soundName) {
        if (this._muted) return

        // For now, use Web Audio API beeps as placeholders
        // Replace with actual sound files later
        switch (soundName) {
            case 'chipBet':
                this._playTone(800, 0.1, 'sine')
                break
            case 'chipWin':
                this._playChord([523, 659, 784], 0.3) // C major
                break
            case 'chipLose':
                this._playTone(200, 0.3, 'sawtooth')
                break
            case 'cardFlip':
                this._playTone(1200, 0.05, 'square')
                break
            case 'correct':
                this._playChord([523, 659], 0.15) // Happy
                break
            case 'wrong':
                this._playTone(150, 0.2, 'sawtooth') // Glitch
                break
            case 'tick':
                this._playTone(1000, 0.02, 'sine')
                break
            case 'alarm':
                this._playAlarm()
                break
            case 'suspense':
                this._playSuspense()
                break
            default:
                console.warn(`Unknown sound: ${soundName}`)
        }
    },

    // Internal: Play a simple tone
    _playTone(freq, duration, type = 'sine') {
        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)()
            const osc = ctx.createOscillator()
            const gain = ctx.createGain()

            osc.type = type
            osc.frequency.value = freq
            gain.gain.value = 0.3

            osc.connect(gain)
            gain.connect(ctx.destination)

            osc.start()
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration)
            osc.stop(ctx.currentTime + duration)
        } catch (e) {
            // Audio not supported
        }
    },

    // Internal: Play a chord
    _playChord(frequencies, duration) {
        frequencies.forEach((freq, i) => {
            setTimeout(() => this._playTone(freq, duration, 'sine'), i * 50)
        })
    },

    // Internal: Play alarm sound
    _playAlarm() {
        const ctx = new (window.AudioContext || window.webkitAudioContext)()
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()

        osc.type = 'square'
        osc.frequency.value = 440
        gain.gain.value = 0.2

        osc.connect(gain)
        gain.connect(ctx.destination)

        osc.start()

        // Alternating beeps
        let toggle = true
        const interval = setInterval(() => {
            osc.frequency.value = toggle ? 440 : 880
            toggle = !toggle
        }, 200)

        setTimeout(() => {
            clearInterval(interval)
            osc.stop()
        }, 1000)
    },

    // Internal: Build suspense
    _playSuspense() {
        const ctx = new (window.AudioContext || window.webkitAudioContext)()
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()

        osc.type = 'sine'
        osc.frequency.value = 100
        gain.gain.value = 0.1

        osc.connect(gain)
        gain.connect(ctx.destination)

        osc.start()
        osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 2)
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 2)
        osc.stop(ctx.currentTime + 2)
    }
}

export default SoundManager
