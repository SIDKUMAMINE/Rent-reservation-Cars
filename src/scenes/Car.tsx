import { useId } from 'react'

export type CarKind = 'hatch' | 'sedan' | 'suv' | 'van'

interface Shape {
  body: string
  glass: string[]
  /** Centres des roues, hauteur et rayon. */
  wheels: [number, number]
  cy: number
  r: number
  doors: string
  handles: [number, number][]
  lamp: string
  tail: string
  crease: string
  mirror: [number, number]
  rails?: string
}

const shapes: Record<CarKind, Shape> = {
  hatch: {
    body: 'M44 118 L42 94 Q43 78 55 70 L86 36 Q95 26 112 25 L204 25 Q224 26 237 37 L274 71 L336 81 Q364 87 369 104 L371 119 Q370 128 361 128 L52 128 Q44 127 44 118Z',
    glass: ['M107 39 Q111 35 118 35 L160 35 L160 71 L79 71Z', 'M168 35 L204 35 Q219 36 228 45 L257 71 L168 71Z'],
    wheels: [108, 304], cy: 124, r: 27,
    doors: 'M164 33 V122 M262 74 Q266 96 256 122 M98 74 Q124 86 138 122',
    handles: [[140, 82], [232, 82]],
    lamp: 'M338 86 Q360 91 366 104 L346 102 Q337 96 338 86Z', tail: 'M44 82 L57 74 L60 94 L43 98Z',
    crease: 'M62 90 Q200 80 336 94', mirror: [252, 66],
  },
  sedan: {
    body: 'M24 114 L25 90 Q27 78 44 75 L98 69 L134 37 Q143 30 158 30 L220 30 Q238 31 251 41 L288 71 L362 81 Q391 87 395 105 L396 119 Q394 128 385 128 L32 128 Q24 126 24 114Z',
    glass: ['M145 43 Q149 40 157 40 L186 40 L186 71 L112 71Z', 'M194 40 L220 40 Q233 41 242 48 L271 71 L194 71Z'],
    wheels: [96, 322], cy: 124, r: 27,
    doors: 'M190 38 V122 M276 74 Q280 96 270 122 M106 74 Q122 88 130 122',
    handles: [[162, 82], [248, 82]],
    lamp: 'M362 86 Q386 90 392 104 L370 102 Q361 96 362 86Z', tail: 'M27 82 L56 78 L54 92 L26 94Z',
    crease: 'M60 90 Q210 78 360 94', mirror: [266, 66],
  },
  suv: {
    body: 'M36 110 L34 62 Q35 52 42 44 L54 26 Q60 18 74 18 L214 18 Q231 19 241 30 L272 62 L346 72 Q373 77 377 95 L379 113 Q378 122 368 122 L46 122 Q37 120 36 110Z',
    glass: ['M61 61 L70 33 Q72 28 80 28 L104 28 L104 61Z', 'M112 28 L162 28 L162 61 L112 61Z', 'M170 28 L212 28 Q223 29 231 37 L252 61 L170 61Z'],
    wheels: [104, 316], cy: 119, r: 32,
    doors: 'M166 26 V114 M260 64 Q264 88 254 114 M108 26 V66 Q136 84 142 114',
    handles: [[142, 74], [234, 74]],
    lamp: 'M348 77 Q368 81 374 95 L354 94 Q347 88 348 77Z', tail: 'M35 62 L48 60 L48 88 L35 88Z',
    crease: 'M56 84 Q200 74 346 86', mirror: [248, 56], rails: 'M78 18 Q80 11 92 11 L196 11 Q206 11 210 18',
  },
  van: {
    body: 'M28 114 L28 52 Q30 22 60 18 L220 16 Q247 17 266 32 L314 68 L366 82 Q389 88 392 106 L392 118 Q390 127 381 127 L38 127 Q28 125 28 114Z',
    glass: ['M46 64 L49 39 Q51 29 62 29 L108 28 L108 64Z', 'M116 28 L182 27 L182 64 L116 64Z', 'M190 27 L220 27 Q239 28 255 39 L289 64 L190 64Z'],
    wheels: [98, 322], cy: 123, r: 28,
    doors: 'M112 26 V96 M186 25 V121 M296 70 Q296 98 280 121',
    handles: [[126, 78], [202, 78]],
    lamp: 'M356 84 Q382 90 388 105 L364 102 Q354 95 356 84Z', tail: 'M29 58 L41 56 L42 90 L29 92Z',
    crease: 'M50 90 Q210 78 356 95', mirror: [282, 60],
  },
}

function Wheel({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <>
      <circle cx={cx} cy={cy} r={r} fill="#14212a" />
      <circle cx={cx} cy={cy} r={r * 0.68} fill="#c9d3d6" />
      <g className="wheel">
        {/* Le cercle invisible garde le centre de rotation au milieu de la roue. */}
        <circle cx={cx} cy={cy} r={r * 0.68} fill="transparent" />
        {[0, 72, 144, 216, 288].map((a) => (
          <path key={a} d={`M${cx - r * 0.15} ${cy - r * 0.2} L${cx - r * 0.24} ${cy - r * 0.6} H${cx + r * 0.24} L${cx + r * 0.15} ${cy - r * 0.2}Z`} fill="#4b5e68" transform={`rotate(${a} ${cx} ${cy})`} />
        ))}
      </g>
      <circle cx={cx} cy={cy} r={r * 0.17} fill="#eef3f3" />
    </>
  )
}

export function Car({ kind, paint, className }: { kind: CarKind; paint: string; className?: string }) {
  const id = useId()
  const s = shapes[kind]
  return (
    <svg className={className} viewBox="0 0 420 158" aria-hidden="true">
      <defs>
        <clipPath id={`${id}b`}><path d={s.body} /></clipPath>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c9ced8" />
          <stop offset="1" stopColor="#3a3f4a" />
        </linearGradient>
      </defs>
      <ellipse cx="210" cy="151" rx="188" ry="6" fill="#04202b" opacity=".32" />
      {s.rails && <path d={s.rails} fill="none" stroke="#14212a" strokeWidth="4" />}
      <path d={s.body} fill={paint} />
      <g clipPath={`url(#${id}b)`}>
        <path d="M0 98 Q210 88 420 102 V140 H0Z" fill="#04202b" opacity=".2" />
        <rect y={s.cy - 7} width="420" height="30" fill="#14212a" opacity=".82" />
        {s.wheels.map((x) => <circle key={x} cx={x} cy={s.cy} r={s.r + 6} fill="#0b161c" />)}
      </g>
      {s.glass.map((d) => <path key={d} d={d} fill={`url(#${id}g)`} />)}
      <path d={s.crease} fill="none" stroke="#fff" strokeWidth="2.5" opacity=".55" strokeLinecap="round" />
      <path d={s.doors} fill="none" stroke="#04202b" strokeWidth="1.6" opacity=".38" />
      {s.handles.map(([x, y]) => <rect key={x} x={x} y={y} width="16" height="4" rx="2" fill="#04202b" opacity=".6" />)}
      <rect x={s.mirror[0]} y={s.mirror[1]} width="17" height="12" rx="5" fill={paint} stroke="#04202b" strokeOpacity=".45" strokeWidth="1.5" />
      <path d={s.lamp} fill="#fffbe0" stroke="#04202b" strokeOpacity=".3" />
      <path d={s.tail} fill="#e02f3f" />
      {s.wheels.map((x) => <Wheel key={x} cx={x} cy={s.cy} r={s.r} />)}
    </svg>
  )
}
