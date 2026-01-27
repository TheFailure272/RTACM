import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { GameProvider } from './context/GameContext'
import Home from './pages/Home'
import Round1 from './pages/Round1'
import Round2 from './pages/Round2'
import Round3 from './pages/Round3'
import Admin from './pages/Admin'
import Spectator from './pages/Spectator'

function App() {
    return (
        <GameProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/round1" element={<Round1 />} />
                    <Route path="/round2/*" element={<Round2 />} />
                    <Route path="/round3/*" element={<Round3 />} />
                    <Route path="/admin" element={<Admin />} />
                    <Route path="/spectator" element={<Spectator />} />
                </Routes>
            </BrowserRouter>
        </GameProvider>
    )
}

export default App
