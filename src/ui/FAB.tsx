import { h } from 'preact'
import { useState } from 'preact/hooks'

export default function FAB(){
  const [open, setOpen] = useState(false)

  return (
    <div className="fab-root">
      {open && (
        <div className="fab-menu" onClick={()=>setOpen(false)}>
          <button className="fab-item">Analyze Game</button>
          <button className="fab-item">Solve Puzzle</button>
          <button className="fab-item">Practice vs AI</button>
        </div>
      )}

      <button
        className={`fab ${open? 'open':''}`}
        aria-label="Quick actions"
        onClick={() => setOpen(o=>!o)}
      >
        <span className="fab-icon">+</span>
      </button>
    </div>
  )
}
