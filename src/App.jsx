import { Routes, Route, Navigate } from 'react-router-dom'
import AppShell from './layouts/AppShell.jsx'
import SessionLobby from './pages/SessionLobby.jsx'
import ConsultationRoom from './pages/ConsultationRoom.jsx'
import SummaryView from './pages/SummaryView.jsx'

export default function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<SessionLobby />} />
        <Route path="/consult" element={<ConsultationRoom />} />
        <Route path="/summary" element={<SummaryView />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  )
}
