import type { ReactNode } from 'react'

import { assetUrl } from '../lib/assets'
import {
  InstagramIcon,
  LinkedinIcon,
  XIcon,
  YoutubeIcon,
} from './BrandIcons'

type NodeKind = 'icon' | 'person' | 'paper' | 'image'

type ConnectNode = {
  id: string
  x: number
  y: number
  kind: NodeKind
  label: string
  src?: string
  icon?: ReactNode
  tone?: string
}

const WIDTH = 720
const HEIGHT = 460
const CENTER = { x: 360, y: 230 }

const nodes: ConnectNode[] = [
  {
    id: 'gmail',
    x: 108,
    y: 92,
    kind: 'image',
    label: 'Gmail',
    src: assetUrl('/favicons/gmail.png'),
  },
  {
    id: 'linkedin',
    x: 78,
    y: 230,
    kind: 'icon',
    label: 'LinkedIn',
    icon: <LinkedinIcon size={20} />,
    tone: '#0A66C2',
  },
  {
    id: 'youtube',
    x: 108,
    y: 368,
    kind: 'icon',
    label: 'YouTube',
    icon: <YoutubeIcon size={20} />,
    tone: '#FF0033',
  },
  {
    id: 'x',
    x: 360,
    y: 62,
    kind: 'icon',
    label: 'X',
    icon: <XIcon size={16} />,
  },
  {
    id: 'maya',
    x: 586,
    y: 92,
    kind: 'person',
    label: 'Maya Okafor',
    src: assetUrl('/images/people/maya-okafor.jpg'),
  },
  {
    id: 'instagram',
    x: 618,
    y: 230,
    kind: 'icon',
    label: 'Instagram',
    icon: <InstagramIcon size={20} />,
    tone: '#E1306C',
  },
  {
    id: 'paper',
    x: 586,
    y: 368,
    kind: 'paper',
    label: 'Paper',
  },
  {
    id: 'daniel',
    x: 360,
    y: 398,
    kind: 'person',
    label: 'Daniel Reyes',
    src: assetUrl('/images/people/daniel-reyes.jpg'),
  },
]

function elbowPath(from: { x: number; y: number }, to: { x: number; y: number }) {
  if (Math.abs(from.y - to.y) < 4) {
    return `M ${from.x} ${from.y} H ${to.x}`
  }
  if (Math.abs(from.x - to.x) < 4) {
    return `M ${from.x} ${from.y} V ${to.y}`
  }

  const midX = from.x + (to.x - from.x) * 0.55
  const radius = 18
  const goingRight = to.x >= from.x
  const goingDown = to.y >= from.y
  const dx = goingRight ? radius : -radius
  const dy = goingDown ? radius : -radius

  return [
    `M ${from.x} ${from.y}`,
    `H ${midX - dx}`,
    `Q ${midX} ${from.y} ${midX} ${from.y + dy}`,
    `V ${to.y - dy}`,
    `Q ${midX} ${to.y} ${midX + dx} ${to.y}`,
    `H ${to.x}`,
  ].join(' ')
}

function nodeAnchor(node: ConnectNode) {
  if (Math.abs(node.x - CENTER.x) < 8) {
    return { x: node.x, y: node.y < CENTER.y ? node.y + 28 : node.y - 28 }
  }
  return { x: node.x < CENTER.x ? node.x + 28 : node.x - 28, y: node.y }
}

export function HeroConnect() {
  return (
    <div
      className="hero-connect relative aspect-[720/460] w-full overflow-visible bg-transparent"
      aria-hidden="true"
    >
      <svg
        className="absolute inset-0 h-full w-full text-mute/45"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        fill="none"
      >
        {nodes.map((node) => (
          <path
            key={node.id}
            d={elbowPath(nodeAnchor(node), CENTER)}
            stroke="currentColor"
            strokeWidth="1.5"
          />
        ))}
        {nodes.map((node) => {
          const start = nodeAnchor(node)
          return (
            <circle
              key={`${node.id}-dot`}
              cx={start.x}
              cy={start.y}
              r="3.2"
              fill="var(--color-paper)"
              stroke="currentColor"
              strokeWidth="1.4"
            />
          )
        })}
      </svg>

      {nodes.map((node) => (
        <div
          key={node.id}
          className="absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden rounded-[14px] bg-surface shadow-card ring-1 ring-line"
          style={{
            left: `${(node.x / WIDTH) * 100}%`,
            top: `${(node.y / HEIGHT) * 100}%`,
            color: node.tone ?? 'var(--color-ink)',
          }}
          title={node.label}
        >
          {node.kind === 'person' && node.src ? (
            <img src={node.src} alt="" className="h-full w-full object-cover" />
          ) : null}
          {node.kind === 'image' && node.src ? (
            <img src={node.src} alt="" className="h-6 w-6 object-contain" />
          ) : null}
          {node.kind === 'icon' ? node.icon : null}
          {node.kind === 'paper' ? (
            <span className="flex h-7 w-5 flex-col justify-center gap-[3px] rounded-[3px] bg-paper px-[3px] ring-1 ring-line">
              <span className="h-[2px] w-full rounded-full bg-mute/50" />
              <span className="h-[2px] w-[80%] rounded-full bg-mute/40" />
              <span className="h-[2px] w-[65%] rounded-full bg-mute/30" />
            </span>
          ) : null}
        </div>
      ))}

      <div className="absolute top-1/2 left-1/2 z-10 flex h-[58px] w-[min(176px,38%)] -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-2.5 rounded-[16px] bg-strong text-on-strong shadow-card">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-[8px] bg-leaf">
          <span className="h-2.5 w-2.5 rounded-full border-[2.4px] border-on-leaf" />
        </span>
        <span className="text-[17px] font-bold tracking-[-0.03em]">OneFeed</span>
      </div>
    </div>
  )
}
