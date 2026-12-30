import type { Dict } from '../i18n/dict'

const speeds = [60, 100, 120]
const numbers = ['19', '177', '15']

export function Tips({ t }: { t: Dict }) {
  return (
    <section id="conduire" className="tips">
      <h2>{t.tips.title}</h2>
      <div className="tips-grid">
        <div>
          <h3>{t.tips.speedTitle}</h3>
          <ul className="signs">
            {speeds.map((s, i) => <li key={s}><b>{s}</b><span>km/h {t.tips.speeds[i]}</span></li>)}
          </ul>
          <h3>{t.tips.helpTitle}</h3>
          <dl>
            {numbers.map((n, i) => <div key={n}><dt>{t.tips.help[i]}</dt><dd>{n}</dd></div>)}
          </dl>
        </div>
        <div className="faq">
          {t.tips.items.map(({ q, a }, i) => <details key={i} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </div>
    </section>
  )
}
