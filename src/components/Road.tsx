import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { useRef, useState } from 'react'
import type { FleetCar } from '../config'
import type { Dict } from '../i18n/dict'
import { Car } from '../scenes/Car'
import { stopScenes } from '../scenes/stops'

const last = stopScenes.length - 1
const steps = stopScenes.map((_, i) => i / last)

function StopText({ t, index }: { t: Dict; index: number }) {
  const { id, km } = stopScenes[index]
  const stop = t.road.stops[id]
  return (
    <div className="stop-text">
      <h3>{stop.name}</h3>
      <p className="stop-time">{t.road.about} {km} km, {stop.time}</p>
      <p>{stop.text}</p>
    </div>
  )
}

/** Animations réduites : les mêmes étapes, dans un simple défilement horizontal. */
function StaticRoad({ t }: { t: Dict }) {
  return (
    <section id="escapades" className="road-static">
      <h2>{t.road.title}</h2>
      <div className="stops-row" tabIndex={0} role="group" aria-label={t.road.title}>
        {stopScenes.map(({ id, sky, Scene }, i) => (
          <article key={id} className="stop" style={{ backgroundColor: sky }}>
            <Scene />
            <StopText t={t} index={i} />
          </article>
        ))}
      </div>
    </section>
  )
}

function DrivenRoad({ t, car }: { t: Dict; car: FleetCar }) {
  const ref = useRef<HTMLElement>(null)
  const carRef = useRef<HTMLDivElement>(null)
  const [km, setKm] = useState(stopScenes[0].km)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const drive = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.0005 })
  const x = useTransform(drive, [0, 1], ['0%', `${(-100 * last) / stopScenes.length}%`])
  const sky = useTransform(drive, steps, stopScenes.map((s) => s.sky))
  const distance = useTransform(drive, steps, stopScenes.map((s) => s.km))
  const dashes = useTransform(drive, (v) => `${-v * last * 100}vw`)
  const bar = useTransform(drive, [0, 1], [0.04, 1])

  useMotionValueEvent(distance, 'change', (v) => setKm(Math.round(v)))
  useMotionValueEvent(drive, 'change', (v) => carRef.current?.style.setProperty('--spin', `${v * 3600}deg`))

  const goTo = (i: number) => {
    const el = ref.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + (el.offsetHeight - window.innerHeight) * steps[i], behavior: 'smooth' })
  }

  return (
    <section id="escapades" className="journey" ref={ref}>
      <motion.div className="journey-view" style={{ backgroundColor: sky }}>
        <motion.div className="strip" style={{ x }}>
          {stopScenes.map(({ id, Scene }, i) => (
            <article key={id} className="stop">
              <Scene />
              <StopText t={t} index={i} />
            </article>
          ))}
        </motion.div>
        <div className="journey-head">
          <h2>{t.road.title}</h2>
          <p className="odometer"><b>{km} km</b> {t.road.from}</p>
        </div>
        <motion.div className="road" style={{ backgroundPositionX: dashes }} aria-hidden="true" />
        <div className="journey-car" ref={carRef}><Car kind={car.kind} paint={car.paint} /></div>
        <div className="stops-nav">
          <motion.i style={{ scaleX: bar }} />
          {stopScenes.map(({ id }, i) => <button key={id} type="button" onClick={() => goTo(i)}>{t.road.stops[id].name}</button>)}
        </div>
      </motion.div>
    </section>
  )
}

export function Road({ t, car }: { t: Dict; car: FleetCar }) {
  return useReducedMotion() ? <StaticRoad t={t} /> : <DrivenRoad t={t} car={car} />
}
