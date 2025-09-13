import HeaderBar from '../components/header/HeaderBar.jsx'

export default function AppShell({ children }) {
  return (
    <div className="app-root">
      <header className="app-header">
        <div className="header-inner container">
          <div className="brand">
            <span className="badge">ACKO</span>
            <span>MER Assistant</span>
          </div>
          <HeaderBar />
        </div>
      </header>
      <main style={{ paddingTop: 16, width: '100%', maxWidth: '100%' }}>
        {children}
      </main>
    </div>
  )
}

