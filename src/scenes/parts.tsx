/** Éléments dessinés réutilisés dans les paysages. La lumière vient toujours de la gauche. */

export interface HouseSpec {
  x: number
  /** Ordonnée du pied de la maison. */
  y: number
  w: number
  h: number
  wall: string
  shade: string
  door?: string
}

export function House({ x, y, w, h, wall, shade, door }: HouseSpec) {
  const side = w * 0.28
  const top = y - h
  return (
    <g>
      <rect x={x} y={top} width={w} height={h + 60} fill={wall} />
      <rect x={x + w - side} y={top} width={side} height={h + 60} fill={shade} />
      <rect x={x - 1} y={top - 4} width={w + 2} height={5} fill={wall} />
      <rect x={x + w * 0.14} y={top + h * 0.2} width={w * 0.15} height={h * 0.2} rx={w * 0.07} fill="#24566a" />
      <rect x={x + w * 0.42} y={top + h * 0.2} width={w * 0.15} height={h * 0.2} rx={w * 0.07} fill="#24566a" />
      {door && <path d={`M${x + w * 0.24} ${y} v${-h * 0.28} a${w * 0.12} ${w * 0.12} 0 0 1 ${w * 0.24} 0 v${h * 0.28}Z`} fill={door} />}
    </g>
  )
}

/** Suite pseudo-aléatoire fixe : le paysage est identique à chaque affichage. */
function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

interface TownOptions {
  seed: number
  from: number
  to: number
  rows: number
  /** Hauteur du sol (y) pour chaque x. */
  ground: (x: number) => number
  rowGap: number
  size: number
  walls: [string, string][]
  doors: string[]
}

export function town({ seed, from, to, rows, ground, rowGap, size, walls, doors }: TownOptions): HouseSpec[] {
  const rnd = seeded(seed)
  const out: HouseSpec[] = []
  for (let r = 0; r < rows; r++) {
    let x = from + rnd() * size * 0.5
    while (x < to) {
      const w = size * (0.75 + rnd() * 0.6)
      const [wall, shade] = walls[Math.floor(rnd() * walls.length)]
      out.push({
        x, w, wall, shade,
        y: ground(x + w / 2) + r * rowGap,
        h: size * (0.75 + rnd() * 0.65),
        door: rnd() > 0.45 ? doors[Math.floor(rnd() * doors.length)] : undefined,
      })
      x += w * (0.92 + rnd() * 0.12)
    }
  }
  return out
}

export function Minaret({ x, y, h, tile = '#15808f' }: { x: number; y: number; h: number; tile?: string }) {
  const w = h * 0.2
  return (
    <g>
      <rect x={x} y={y - h} width={w} height={h} fill="#fbf7ea" />
      <rect x={x + w * 0.68} y={y - h} width={w * 0.32} height={h} fill="#d6dfdb" />
      <rect x={x} y={y - h * 0.93} width={w} height={h * 0.1} fill={tile} />
      <path d={`M${x} ${y - h} ${[0, 1, 2, 3].map(() => `h${w * 0.125} v${-h * 0.035} h${w * 0.125} v${h * 0.035}`).join(' ')}Z`} fill="#fbf7ea" />
      <rect x={x + w * 0.27} y={y - h * 1.2} width={w * 0.46} height={h * 0.2} fill="#fbf7ea" />
      <rect x={x + w * 0.58} y={y - h * 1.2} width={w * 0.15} height={h * 0.2} fill="#d6dfdb" />
      <path d={`M${x + w * 0.24} ${y - h * 1.2} q${w * 0.26} ${-h * 0.13} ${w * 0.52} 0Z`} fill={tile} />
      <path d={`M${x + w * 0.5} ${y - h * 1.25} v${-h * 0.09}`} stroke="#d99a00" strokeWidth={h * 0.014} />
      <path d={`M${x + w * 0.32} ${y - h * 0.55} v${-h * 0.09} a${w * 0.18} ${w * 0.18} 0 0 1 ${w * 0.36} 0 v${h * 0.09}Z`} fill="#24566a" />
    </g>
  )
}

export function Palm({ x, y, h, dark = false }: { x: number; y: number; h: number; dark?: boolean }) {
  const leaf = dark ? '#0b4a4c' : '#157a63'
  const under = dark ? '#083a3e' : '#0d5b50'
  const top = y - h
  const l = h * 0.36
  return (
    <g>
      <path d={`M${x - h * 0.025} ${y} Q${x + h * 0.05} ${y - h * 0.5} ${x} ${top} l${h * 0.03} 0 Q${x + h * 0.1} ${y - h * 0.5} ${x + h * 0.045} ${y}Z`} fill="#6e4f3c" />
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${x} ${top} q${d * l * 0.5} ${-l * 0.1} ${d * l * 0.75} ${l * 0.75} q${-d * l * 0.45} ${-l * 0.5} ${-d * l * 0.75} ${-l * 0.6}Z`} fill={under} />
          <path d={`M${x} ${top} q${d * l * 0.6} ${-l * 0.45} ${d * l} ${l * 0.2} q${-d * l * 0.5} ${-l * 0.25} ${-d * l} ${-l * 0.05}Z`} fill={leaf} />
          <path d={`M${x} ${top} q${d * l * 0.3} ${-l * 0.75} ${d * l * 0.85} ${-l * 0.4} q${-d * l * 0.5} ${l * 0.05} ${-d * l * 0.85} ${l * 0.5}Z`} fill={leaf} />
        </g>
      ))}
    </g>
  )
}

export function Gulls({ x, y }: { x: number; y: number }) {
  return (
    <g className="gulls" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${x} ${y} q9 -10 17 0 q9 -10 17 0`} />
      <path d={`M${x + 52} ${y - 24} q7 -8 13 0 q7 -8 13 0`} />
      <path d={`M${x + 70} ${y + 14} q6 -7 11 0 q6 -7 11 0`} />
    </g>
  )
}

export function Glints({ items }: { items: [number, number, number][] }) {
  return (
    <g className="glints" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".55">
      {items.map(([x, y, w]) => <path key={`${x}-${y}`} d={`M${x} ${y} h${w}`} />)}
    </g>
  )
}
