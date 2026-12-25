import { useState } from 'react'
import { Link } from 'react-router-dom'
import { lessons, quiz } from '../data/lessons'

export default function Learn() {
  const [open, setOpen] = useState<string | null>(lessons[0].id)
  const [picked, setPicked] = useState<(number | null)[]>(quiz.map(() => null))
  const score = picked.reduce<number>((n, p, i) => (p === quiz[i].answer ? n + 1 : n), 0)
  const done = picked.every((p) => p !== null)

  return (
    <div className="wrap narrow">
      <h1>Smoke basics</h1>
      <p className="lead">Five short lessons, then a quick check. Takes about five minutes.</p>

      <div className="acc">
        {lessons.map((l) => {
          const isOpen = open === l.id
          return (
            <section key={l.id}>
              <h2>
                <button aria-expanded={isOpen} aria-controls={`p-${l.id}`} onClick={() => setOpen(isOpen ? null : l.id)}>
                  {l.title}
                </button>
              </h2>
              {isOpen && (
                <div id={`p-${l.id}`} className="acc-body">
                  {l.body.map((t) => <p key={t}>{t}</p>)}
                </div>
              )}
            </section>
          )
        })}
      </div>

      <h2>Quick check</h2>
      {quiz.map((item, qi) => (
        <fieldset key={item.q} className="q">
          <legend>{item.q}</legend>
          {item.options.map((o, oi) => (
            <label key={o}>
              <input type="radio" name={`q${qi}`} checked={picked[qi] === oi} onChange={() => setPicked((p) => p.map((v, i) => (i === qi ? oi : v)))} /> {o}
            </label>
          ))}
          {picked[qi] !== null && (
            <p className={picked[qi] === item.answer ? 'ok' : 'bad'}>
              {picked[qi] === item.answer ? 'Correct. ' : 'Not quite. '}{item.why}
            </p>
          )}
        </fieldset>
      ))}
      <p aria-live="polite" className="score">{done ? `You scored ${score} out of ${quiz.length}.` : 'Answer every question to see your score.'}</p>
      <button className="ghost" onClick={() => setPicked(quiz.map(() => null))}>Reset quiz</button>
      <p><Link className="btn primary" to="/maps">Try a real map</Link></p>
    </div>
  )
}
