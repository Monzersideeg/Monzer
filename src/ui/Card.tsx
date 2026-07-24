import { h } from 'preact'

type Props = {
  title: string
  description?: string
  actionLabel?: string
  progress?: number
  accent?: string
}

export default function Card({title, description, actionLabel, progress=0, accent='--ai'}: Props){
  return (
    <article className="card" role="article">
      <div className="card-left">
        <div className="thumbnail" aria-hidden></div>
      </div>
      <div className="card-body">
        <h3>{title}</h3>
        {description && <p className="muted">{description}</p>}
        <div className="card-meta">
          <button className="btn primary">{actionLabel || 'Open'}</button>
          <div className="progress" aria-hidden>
            <div className="bar" style={{width: `${Math.round(progress*100)}%`}}></div>
          </div>
        </div>
      </div>
    </article>
  )
}
