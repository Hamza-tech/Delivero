import { motion } from 'framer-motion'
import { EASE } from '../lib/motion'

const routes = [
  'M40 470 C 220 430, 300 250, 520 270 S 820 240, 1010 120',
  'M70 120 C 260 160, 360 360, 600 350 S 900 380, 1150 300',
  'M120 560 C 340 520, 520 520, 700 470 S 980 470, 1160 520',
]

const nodes = [
  { cx: 520, cy: 270 },
  { cx: 600, cy: 350 },
  { cx: 1010, cy: 120 },
  { cx: 700, cy: 470 },
]

function LogisticsMap() {
  return (
    <svg
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="map-route" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFC53D" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.2" />
        </linearGradient>
        <radialGradient id="map-node" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFB020" />
          <stop offset="100%" stopColor="#FFB020" stopOpacity="0" />
        </radialGradient>
      </defs>

      {routes.map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="2" />
          <motion.path
            id={`map-route-${i}`}
            d={d}
            fill="none"
            stroke="url(#map-route)"
            strokeWidth="2"
            strokeDasharray="4 10"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2.4, delay: 0.2 + i * 0.3, ease: EASE }}
          />
          <circle r="3.5" fill="#FFB020">
            <animateMotion dur={`${7 + i * 2}s`} repeatCount="indefinite" rotate="auto">
              <mpath href={`#map-route-${i}`} />
            </animateMotion>
          </circle>
        </g>
      ))}

      {nodes.map((n, i) => (
        <g key={i}>
          <circle cx={n.cx} cy={n.cy} r="26" fill="url(#map-node)" opacity="0.5" />
          <circle cx={n.cx} cy={n.cy} r="3.5" fill="#FFB020" />
          <circle cx={n.cx} cy={n.cy} r="3.5" fill="none" stroke="#FFB020" strokeWidth="1.5">
            <animate attributeName="r" values="3.5;14;3.5" dur="3s" begin={`${i * 0.6}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.8;0;0.8" dur="3s" begin={`${i * 0.6}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}
    </svg>
  )
}

export default LogisticsMap
