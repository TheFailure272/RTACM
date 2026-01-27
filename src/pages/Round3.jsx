import { Routes, Route } from 'react-router-dom'
import PokerLobby from './Round3/PokerLobby'
import PokerTable from './Round3/PokerTable'

export default function Round3() {
    return (
        <Routes>
            <Route index element={<PokerLobby />} />
            <Route path="table" element={<PokerTable />} />
        </Routes>
    )
}
