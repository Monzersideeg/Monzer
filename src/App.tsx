import { h } from 'preact'
import { useState } from 'preact/hooks'
import BottomNav from './components/BottomNav'
import Home from './screens/Home'
import Profile from './screens/Profile'

export default function App() {
  const [tab, setTab] = useState<'home'|'learn'|'openings'|'puzzles'|'ai'|'profile'>('home')

  return (
    <div className="shell">
      <main className="content">
        {tab === 'home' && <Home />}
        {tab === 'profile' && <Profile />}
        {/* placeholders for other tabs */}
        {tab !== 'home' && tab !== 'profile' && (
          <div className="placeholder">{tab.toUpperCase()} — Coming soon</div>
        )}
      </main>

      <BottomNav active={tab} onChange={(t) => setTab(t)} />
    </div>
  )
}
