import { h } from 'preact'

type Props = {
  active: string
  onChange: (id: any) => void
}

export default function BottomNav({active, onChange}: Props){
  const tabs = [
    {id: 'home', label: 'Home'},
    {id: 'learn', label: 'Learn'},
    {id: 'openings', label: 'Openings'},
    {id: 'puzzles', label: 'Puzzles'},
    {id: 'ai', label: 'AI'},
    {id: 'profile', label: 'Profile'},
  ]

  return (
    <nav className="bottom-nav" role="navigation" aria-label="Main navigation">
      {tabs.map(t=> (
        <button
          key={t.id}
          className={`nav-item ${active===t.id? 'active':''}`}
          onClick={()=> onChange(t.id)}
          aria-current={active===t.id}
        >
          <span className="nav-icon" aria-hidden>●</span>
          <span className="nav-label">{t.label}</span>
        </button>
      ))}
    </nav>
  )
}
