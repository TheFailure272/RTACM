import { Routes, Route } from 'react-router-dom'
import ChatLobby from './Round2/ChatLobby'
import ChatRoom from './Round2/ChatRoom'

export default function Round2() {
    return (
        <Routes>
            <Route index element={<ChatLobby />} />
            <Route path="room/:roomCode" element={<ChatRoom />} />
        </Routes>
    )
}
