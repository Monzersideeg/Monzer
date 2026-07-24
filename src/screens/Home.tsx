import { h } from 'preact'
import Card from '../ui/Card'
import FAB from '../ui/FAB'

export default function Home(){
  return (
    <div className="screen">
      <div className="greeting">
        <h1>Welcome back</h1>
        <p className="muted">Daily goal: 30 minutes • Current streak: 4 days</p>
      </div>

      <div className="card-stack">
        <Card title="Continue Learning" description="Continue the 'Fundamentals' lesson" actionLabel="Continue" progress={0.6} accent="--lessons" />
        <Card title="Puzzle of the Day" description="Tactical motif: Back-rank" actionLabel="Play" progress={0.12} accent="--puzzles"/>
        <Card title="Recommended Opening" description="Study: Sicilian Defense — Najdorf" actionLabel="Study" progress={0.34} accent="--openings"/>
        <Card title="AI Analysis" description="Recent analysis of your last game" actionLabel="View" progress={0.82} accent="--ai"/>
      </div>

      <FAB />
    </div>
  )
}
