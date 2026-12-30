import { motion, type MotionValue, useTransform } from 'motion/react'
import { Glints, Gulls, House, Minaret, Palm, town } from './parts'

const hill = (x: number) => 392 - 150 * Math.exp(-(((x - 1010) / 250) ** 2)) - 40 * Math.exp(-(((x - 1330) / 160) ** 2))

const medina = town({
  seed: 77, from: 640, to: 1500, rows: 6, ground: hill, rowGap: 32, size: 52,
  walls: [['#ffffff', '#cfdfe0'], ['#fdf6e0', '#dcd2b4'], ['#f7fbfa', '#c4d9dc'], ['#ffe9a6', '#e2c169'], ['#f7b7cc', '#d98aa6']],
  doors: ['#15808f', '#c92c6d', '#0a5a86', '#d99a00'],
})

/** Le détroit, la médina et la côte espagnole. `scroll` va de 0 à 1 pendant que l'accueil sort de l'écran. */
export function TangierScene({ scroll, spain }: { scroll: MotionValue<number>; spain: string }) {
  const far = useTransform(scroll, [0, 1], [0, 70])
  const near = useTransform(scroll, [0, 1], [0, 34])
  const sun = useTransform(scroll, [0, 1], [0, 130])
  return (
    <svg className="scene" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f93a6" />
          <stop offset="1" stopColor="#07617c" />
        </linearGradient>
        <linearGradient id="slope" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3b9b84" />
          <stop offset="1" stopColor="#1f7470" />
        </linearGradient>
      </defs>
      <motion.circle cx="730" cy="222" r="74" fill="#ffd21f" style={{ y: sun }} />
      <motion.g style={{ y: far }}>
        <path d="M0 338 Q90 304 170 316 T340 300 Q430 282 520 312 T720 322 Q800 326 860 338 V360 H0Z" fill="#8fd6da" />
        <path d="M130 338 Q250 312 360 322 T640 338Z" fill="#74c6cd" />
        <text x="380" y="332" textAnchor="middle" className="scene-label">{spain}</text>
      </motion.g>
      <rect y="336" width="1440" height="304" fill="url(#sea)" />
      <path d="M560 338 h170 l-40 60 h40 l-90 90 h-170 l50 -90 h50z" fill="#ffe680" opacity=".28" />
      <Glints items={[[80, 366, 60], [240, 392, 90], [430, 372, 40], [520, 420, 120], [150, 440, 130], [370, 468, 80], [40, 494, 100], [610, 380, 50], [580, 476, 70]]} />
      <g className="ferry">
        <path d="M0 392 h150 l-16 26 h-120z" fill="#f7fbfa" />
        <path d="M2 398 h146 l-4 7 h-139z" fill="#c92c6d" />
        <path d="M22 374 h96 l8 18 h-108z" fill="#fff" />
        <path d="M34 362 h62 l8 12 h-74z" fill="#d7e6e7" />
        <path d="M80 344 h16 l3 18 h-19z" fill="#ffd21f" />
        <path d="M30 380 h84" stroke="#24566a" strokeWidth="4" strokeDasharray="7 5" />
      </g>
      <motion.g style={{ y: near }}>
        <path d="M600 640 Q640 430 760 370 Q880 250 1010 238 Q1120 232 1200 300 Q1290 340 1340 338 Q1410 340 1500 380 V640Z" fill="url(#slope)" />
        <Minaret x={996} y={282} h={128} />
        {medina.slice(0, Math.floor(medina.length / 2)).map((h) => <House key={`${h.x}`} {...h} />)}
        <Minaret x={1236} y={420} h={150} tile="#0a5a86" />
        {medina.slice(Math.floor(medina.length / 2)).map((h) => <House key={`${h.x}`} {...h} />)}
        <Palm x={850} y={500} h={120} />
        <Palm x={1120} y={530} h={140} />
        <Palm x={700} y={540} h={110} />
      </motion.g>
      <Gulls x={1080} y={110} />
      <path d="M0 560 Q200 528 420 540 T800 530 Q1100 520 1440 540 V640 H0Z" fill="#0d5b50" />
      <path d="M0 580 Q300 552 640 562 T1440 560 V640 H0Z" fill="#0a4a48" />
    </svg>
  )
}
