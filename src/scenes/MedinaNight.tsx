import { town, type HouseSpec } from './parts'

const NIGHT = '#0b1d3a'
const FAR = '#1746a2'
const LIGHT = '#efb63f'
const GROUND = 200

const silhouette = { from: -30, to: 1960, rows: 1, rowGap: 0, walls: [[NIGHT, NIGHT]] as [string, string][], doors: [LIGHT] }
const far = town({ ...silhouette, seed: 41, size: 74, ground: (x) => 172 - 34 * Math.exp(-(((x - 960) / 420) ** 2)) })
const near = town({ ...silhouette, seed: 19, size: 62, ground: (x) => GROUND - 14 * Math.exp(-(((x - 960) / 380) ** 2)) })

// Un peu plus large que la maison, pour ne laisser aucun jour entre deux murs.
const roof = ({ x, y, w, h }: HouseSpec) => `M${x} ${GROUND + 1} V${y - h} h${w * 1.06} V${GROUND + 1}Z`

function Tower({ x, h, fill, lit }: { x: number; h: number; fill: string; lit?: boolean }) {
  const w = h * 0.19
  const top = GROUND - h
  return (
    <g>
      <path
        fill={fill}
        d={`M${x} ${GROUND + 1} V${top} ${[0, 1, 2].map(() => `v-5 h${w / 5} v5 h${w / 5}`).join(' ').replace(/ h[\d.]+$/, '')} V${GROUND + 1}Z
          M${x + w * 0.28} ${top + 1} v${-h * 0.15} q${w * 0.22} ${-h * 0.11} ${w * 0.44} 0 v${h * 0.15}Z`}
      />
      <path d={`M${x + w / 2} ${top - h * 0.18} v${-h * 0.1}`} stroke={fill} strokeWidth="2" />
      {lit && <path d={`M${x + w * 0.34} ${top + h * 0.3} v${-h * 0.09} a${w * 0.16} ${w * 0.16} 0 0 1 ${w * 0.32} 0 v${h * 0.09}Z`} fill={LIGHT} />}
    </g>
  )
}

/** La médina de Tanger la nuit, en silhouette : elle fait passer la page blanche au bas de page. */
export function MedinaNight() {
  return (
    <svg className="medina-night" viewBox={`0 0 1920 ${GROUND}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <Tower x={690} h={158} fill={FAR} />
      <Tower x={1420} h={132} fill={FAR} />
      <path d={far.map(roof).join('')} fill={FAR} />
      <Tower x={1010} h={168} fill={NIGHT} lit />
      <Tower x={330} h={136} fill={NIGHT} lit />
      <Tower x={1690} h={142} fill={NIGHT} lit />
      <path d={near.map(roof).join('')} fill={NIGHT} />
      {near.filter((h) => h.door).map(({ x, y, w, h }) => (
        <path key={x} d={`M${x + w * 0.4} ${y - h * 0.5} v-8 a5 5 0 0 1 10 0 v8Z`} fill={LIGHT} />
      ))}
    </svg>
  )
}
