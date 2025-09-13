import TranscriptList from './TranscriptList.jsx'
import ComposerBar from './ComposerBar.jsx'

export default function TranscriptPanel() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 160px)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h3 style={{ marginTop: 0 }}>Live Transcript</h3>
        <span className="badge">Streaming</span>
      </div>
      <div style={{ flex: 1, overflow: 'auto' }}>
        <TranscriptList />
      </div>
      <div style={{ marginTop: 8 }}>
        <ComposerBar />
      </div>
    </div>
  )
}

