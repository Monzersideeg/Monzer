import { h } from 'preact'

export default function Profile(){
  return (
    <div className="screen screen-center">
      <div className="avatar large">U</div>
      <h2>Telegram User</h2>
      <p className="muted">Profile pulls avatar & username from Telegram WebApp (when available).</p>
    </div>
  )
}
