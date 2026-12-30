import type { ReactElement } from 'react'
import type { StopId } from '../i18n/dict'
import { Glints, Gulls, House, Minaret, Palm, town } from './parts'

// Chaque scène mesure 1200 × 700. Le sujet principal reste entre x = 440 et 760,
// la seule partie visible sur un téléphone.
const Frame = ({ children }: { children: ReactElement | ReactElement[] }) => (
  <svg className="scene" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true">{children}</svg>
)

const Sea = () => (
  <g>
    <rect x="-5" y="430" width="1210" height="280" fill="#0b7f97" />
    <rect x="-5" y="500" width="1210" height="210" fill="#07617c" />
    <Glints items={[[60, 456, 80], [220, 478, 120], [380, 450, 50], [120, 520, 140], [940, 460, 90], [1060, 500, 70], [330, 540, 90], [880, 530, 120]]} />
  </g>
)

function Spartel() {
  return (
    <Frame>
      <Sea />
      <path d="M430 700 Q450 520 520 470 Q560 440 640 436 Q860 420 960 350 Q1080 280 1200 300 V700Z" fill="#2f8a72" />
      <path d="M430 700 Q450 520 520 470 Q548 448 580 442 Q548 560 590 700Z" fill="#b98f63" />
      <path d="M520 470 Q548 448 580 442 Q560 510 570 580 Q530 540 520 470Z" fill="#dab483" />
      <path d="M760 700 Q820 520 1000 440 Q1100 400 1200 400 V700Z" fill="#1c6e64" />
      <g>
        <rect x="560" y="376" width="150" height="66" fill="#fff6dc" />
        <rect x="668" y="376" width="42" height="66" fill="#dccf9f" />
        <path d="M552 376 h166 l-10 -14 h-146z" fill="#c9553f" />
        <rect x="600" y="190" width="64" height="196" fill="#ffe08a" />
        <rect x="644" y="190" width="20" height="196" fill="#d9ab45" />
        <path d="M590 190 h84 v-14 h-84z" fill="#fff6dc" />
        <path d="M600 176 l5 -10 5 10 5 -10 5 10 5 -10 5 10 5 -10 5 10 5 -10 5 10 5 -10 5 10 4 -8z" fill="#fff6dc" />
        <rect x="614" y="128" width="36" height="42" fill="#24566a" />
        <rect className="beacon" x="620" y="134" width="24" height="30" fill="#fff3a8" />
        <path d="M608 128 q24 -34 48 0Z" fill="#0a5a86" />
        <path d="M620 250 v-16 a10 10 0 0 1 20 0 v16Z M620 320 v-16 a10 10 0 0 1 20 0 v16Z" fill="#24566a" />
        <path d="M578 442 v-28 a11 11 0 0 1 22 0 v28Z" fill="#15808f" />
      </g>
      <Palm x={750} y={452} h={150} />
      <Palm x={790} y={456} h={110} />
      <Gulls x={450} y={250} />
    </Frame>
  )
}

const asilahTown = town({
  seed: 31, from: 520, to: 1200, rows: 2, ground: () => 400, rowGap: 26, size: 66,
  walls: [['#ffffff', '#cfdfe0'], ['#f7fbfa', '#c4d9dc'], ['#ffffff', '#cfe4ea']],
  doors: ['#0a7fb0'],
})

function Asilah() {
  const merlons = Array.from({ length: 24 }, (_, i) => 500 + i * 30)
  return (
    <Frame>
      <Sea />
      <g>{asilahTown.map((h) => <House key={h.x} {...h} />)}</g>
      <Minaret x={800} y={400} h={170} tile="#0a7fb0" />
      <g>
        <path d="M470 700 L490 424 H1210 V700Z" fill="#e6c283" />
        <path d="M470 700 L490 424 H560 L566 700Z" fill="#f6dba6" />
        {merlons.map((x) => <rect key={x} x={x} y="408" width="17" height="18" fill="#e6c283" />)}
        <path d="M560 700 L566 340 H690 L700 700Z" fill="#f0cf94" />
        <path d="M656 340 H690 L700 700 H664Z" fill="#c99e5b" />
        {[566, 594, 622, 650, 676].map((x) => <rect key={x} x={x} y="324" width="15" height="18" fill="#f0cf94" />)}
        <path d="M600 420 v-22 a12 12 0 0 1 24 0 v22Z" fill="#7a5a30" />
      </g>
      <g>
        {/* Fresque sur la muraille */}
        <rect x="730" y="462" width="250" height="110" fill="#fff" />
        <path d="M730 572 V520 Q790 470 850 520 T980 510 V572Z" fill="#15a9b8" />
        <circle cx="920" cy="492" r="20" fill="#c92c6d" />
        <path d="M750 500 q24 -34 48 0 q-24 34 -48 0Z" fill="#ffd21f" />
        <circle cx="774" cy="500" r="8" fill="#062531" />
        <path d="M850 572 q10 -60 50 -66 q-6 46 -50 66Z" fill="#157a63" />
      </g>
      <path d="M380 700 Q440 600 580 600 H1210 V700Z" fill="#e9cf9b" />
      <g>
        <path d="M250 560 h110 l-18 24 h-76z" fill="#0a5a86" />
        <path d="M250 560 h110 l-4 7 h-102z" fill="#ffd21f" />
        <path d="M300 556 V490 L346 548Z" fill="#fff" />
      </g>
      <Gulls x={420} y={290} />
    </Frame>
  )
}

const tetouanTown = town({
  seed: 58, from: 300, to: 1010, rows: 7,
  ground: (x) => 480 - 90 * Math.exp(-(((x - 640) / 200) ** 2)),
  rowGap: 26, size: 48,
  walls: [['#ffffff', '#cddde0'], ['#fbfdfc', '#c0d4d8'], ['#fff9ea', '#dfd5bb']],
  doors: ['#1c7a58', '#1c7a58', '#0a5a86'],
})

function Tetouan() {
  return (
    <Frame>
      <rect x="-5" y="430" width="300" height="270" fill="#0b7f97" />
      <path d="M-5 470 L120 380 L230 410 L380 230 L470 310 L590 190 L720 320 L850 220 L980 330 L1090 250 L1205 340 V700 H-5Z" fill="#7fa9ad" />
      <path d="M380 230 L470 310 L430 420 L400 330Z M590 190 L720 320 L680 420 L640 300Z M850 220 L980 330 L920 420 L890 310Z M1090 250 L1205 340 V430 L1130 340Z" fill="#5d8b93" />
      <path d="M-5 520 Q200 400 420 450 T840 440 Q1040 430 1205 470 V700 H-5Z" fill="#2f8a72" />
      <Minaret x={616} y={400} h={136} tile="#1c7a58" />
      <g>{tetouanTown.map((h) => <House key={h.x} {...h} />)}</g>
      <Minaret x={470} y={520} h={120} tile="#1c7a58" />
      <path d="M-5 610 Q300 560 600 590 T1205 580 V700 H-5Z" fill="#1c6e64" />
      <Palm x={730} y={610} h={130} />
      <Palm x={270} y={610} h={110} />
      <Palm x={1010} y={600} h={140} />
    </Frame>
  )
}

const blueTown = town({
  seed: 12, from: 260, to: 1060, rows: 9,
  ground: (x) => 400 - 60 * Math.exp(-(((x - 650) / 230) ** 2)) + 0.05 * Math.abs(x - 650),
  rowGap: 27, size: 54,
  walls: [['#4fa8e8', '#2478c4'], ['#8fcbf4', '#5a9fd6'], ['#2f86d6', '#1a5fa8'], ['#dff0fb', '#a5cbe6'], ['#6fbaf0', '#3a88cc']],
  doors: ['#0e4a94', '#0e4a94', '#ffd21f', '#c92c6d'],
})

function Chaouen() {
  return (
    <Frame>
      <path d="M-5 460 L200 330 L340 380 L520 120 L600 200 L690 90 L880 330 L1000 270 L1205 420 V700 H-5Z" fill="#6f8fae" />
      <path d="M520 120 L600 200 L580 340 L545 230Z M690 90 L880 330 L800 380 L730 220Z M1000 270 L1205 420 V480 L1050 380Z" fill="#4c6d92" />
      <path d="M-5 520 Q180 400 380 400 Q650 300 900 400 Q1080 420 1205 490 V700 H-5Z" fill="#2c7a63" />
      <Minaret x={690} y={400} h={120} tile="#c9553f" />
      <g>{blueTown.map((h) => <House key={h.x} {...h} />)}</g>
      <path d="M-5 620 Q300 580 620 604 T1205 590 V700 H-5Z" fill="#175a50" />
      <Palm x={360} y={620} h={90} dark />
      <Palm x={900} y={615} h={110} dark />
    </Frame>
  )
}

export const stopScenes: { id: StopId; km: number; sky: string; Scene: () => ReactElement }[] = [
  { id: 'spartel', km: 15, sky: '#8fd8e0', Scene: Spartel },
  { id: 'asilah', km: 45, sky: '#ffc9ad', Scene: Asilah },
  { id: 'tetouan', km: 63, sky: '#c4e6d6', Scene: Tetouan },
  { id: 'chaouen', km: 110, sky: '#f9c3d2', Scene: Chaouen },
]
