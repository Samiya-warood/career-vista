import { GraduationCap, Briefcase, TrendingUp, FileText, Lightbulb } from 'lucide-react'

const NODES = [
  { id: 'education', title: 'Education', text: 'Learn and build a strong foundation.', icon: GraduationCap, left: '50%', top: '9.3%', delay: '0s' },
  { id: 'career', title: 'Career', text: 'Explore careers that match your passion.', icon: Briefcase, left: '88.7%', top: '37.4%', delay: '1.1s' },
  { id: 'success', title: 'Success', text: 'Achieve your goals and build your dream future.', icon: TrendingUp, left: '73.9%', top: '82.9%', delay: '2.2s' },
  { id: 'job', title: 'Job', text: 'Find the right job and grow your experience.', icon: FileText, left: '26.1%', top: '82.9%', delay: '3.3s' },
  { id: 'skills', title: 'Skills', text: 'Develop skills that make you stand out.', icon: Lightbulb, left: '11.3%', top: '37.4%', delay: '4.4s' },
]

const ARCS = [
  'M271.3 53.8 A162.7 162.7 0 0 1 313 83',
  'M361.1 222.6 A162.7 162.7 0 0 1 346.2 271.3',
  'M228.2 360.2 A162.7 162.7 0 0 1 177.4 361.1',
  'M56.4 276.4 A162.7 162.7 0 0 1 39.8 228.2',
  'M83 87 A162.7 162.7 0 0 1 123.6 56.4',
]

const HEADS = [
  'M315.2 85.1 L304.2 82 L311.7 74.2 Z',
  'M344.9 274 L344.4 262.6 L354.1 267.4 Z',
  'M174.4 360.7 L185 356.7 L183.5 367.4 Z',
  'M39.3 225.3 L46.3 234.2 L35.7 236.1 Z',
  'M126.3 55 L120 64.4 L114.9 54.9 Z',
]

const SPARKLES = [
  { x: 338, y: 118, s: 6 },
  { x: 62, y: 196, s: 5 },
  { x: 300, y: 322, s: 5 },
  { x: 104, y: 300, s: 6 },
  { x: 356, y: 268, s: 4 },
]

function Student() {
  return (
    <g className="journey-student">
      <circle className="journey-glow" cx="200" cy="200" r="92" fill="url(#journey-glow)" />
      <circle cx="200" cy="200" r="74" fill="url(#journey-disc)" />

      <g clipPath="url(#journey-clip)">
        <path d="M231 197c22 5 35 22 38 45 2 14 2 25 1 36h-47z" fill="#3B2A8C" />
        <path d="M236 211q16 6 20 22-12-8-22-8z" fill="#2E2072" />

        <ellipse cx="199" cy="160" rx="27" ry="24" fill="#2E2450" />
        <circle cx="181" cy="145" r="10.5" fill="#2E2450" />
        <circle cx="199" cy="139" r="12" fill="#2E2450" />
        <circle cx="217" cy="145" r="10" fill="#2E2450" />
        <circle cx="172" cy="159" r="8.5" fill="#2E2450" />
        <circle cx="226" cy="159" r="8" fill="#2E2450" />

        <circle cx="180" cy="173" r="4.8" fill="#E8B896" />
        <ellipse cx="202" cy="170" rx="21" ry="22" fill="#F3C9A6" />
        <path d="M181 161q3-18 21-20q19 2 21 18q-6-9-18-10q-14 2-24 12z" fill="#2E2450" />

        <path d="M190 164q4-3 9-1" fill="none" stroke="#2E2450" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M208 163q5-2 9 1" fill="none" stroke="#2E2450" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="195" cy="171" r="2.8" fill="#2E2450" />
        <circle cx="213" cy="171" r="2.8" fill="#2E2450" />
        <ellipse cx="186" cy="179" rx="4.4" ry="2.6" fill="#EE9E93" opacity="0.42" />
        <ellipse cx="221" cy="179" rx="4.4" ry="2.6" fill="#EE9E93" opacity="0.42" />
        <path d="M198 182q6 5 11 0" fill="none" stroke="#2E2450" strokeWidth="2.2" strokeLinecap="round" />

        <path d="M192 189h20v10a10 10 0 0 1-20 0z" fill="#E8B896" />

        <path d="M202 197c-26 0-43 16-47 40-3 16-4 30-4 41h102c0-11-1-25-4-41-4-24-21-40-47-40z" fill="#6B4BE8" />
        <path d="M181 196q21 20 42 0 4 6 5 12-23 18-52 0 1-6 5-12z" fill="#5433D6" />
        <path d="M186 199q16 13 32 0-4 13-16 13t-16-13z" fill="#F4F1FF" />
        <path d="M192 213v18" fill="none" stroke="#F4F1FF" strokeWidth="3" strokeLinecap="round" />
        <path d="M209 213v18" fill="none" stroke="#F4F1FF" strokeWidth="3" strokeLinecap="round" />

        <path d="M166 218C154 234 155 250 168 257" fill="none" stroke="#7C5CF0" strokeWidth="17" strokeLinecap="round" />
        <path d="M236 218C248 232 247 246 235 253" fill="none" stroke="#6B4BE8" strokeWidth="17" strokeLinecap="round" />

        <path d="M160 224l78-8 11 46-88 8z" fill="#DDE2ED" stroke="#C4CBDA" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="204" cy="243" r="5.4" fill="#BAC2D2" />
        <path d="M161 270l88-8 9 13-105 7z" fill="#EFF2F8" stroke="#D1D8E6" strokeWidth="1.6" strokeLinejoin="round" />

        <ellipse cx="167" cy="259" rx="9.5" ry="7" fill="#F3C9A6" transform="rotate(-14 167 259)" />
        <ellipse cx="243" cy="253" rx="9.5" ry="7" fill="#F3C9A6" transform="rotate(14 243 253)" />
      </g>
    </g>
  )
}

export default function CareerJourney() {
  return (
    <div className="journey">
      <svg className="journey-canvas" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id="journey-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0.5" stopColor="#C9B6FF" stopOpacity="0.45" />
            <stop offset="1" stopColor="#C9B6FF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="journey-disc" cx="50%" cy="40%" r="64%">
            <stop offset="0" stopColor="#F3EEFE" />
            <stop offset="1" stopColor="#DFD4FB" />
          </radialGradient>
          <linearGradient id="journey-path" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7C5CF0" />
            <stop offset="1" stopColor="#5B8DEF" />
          </linearGradient>
          <clipPath id="journey-clip">
            <circle cx="200" cy="200" r="74" />
          </clipPath>
        </defs>

        <g className="journey-sparkles">
          {SPARKLES.map((s) => (
            <path
              key={`${s.x}-${s.y}`}
              d={`M${s.x} ${s.y - s.s}c.5 ${s.s * 0.6} .9 ${s.s * 0.8} ${s.s} ${s.s}c-${s.s * 0.1} .5-${s.s * 0.8} .5-${s.s} ${s.s}c-.5-${s.s * 0.6}-.9-${s.s * 0.8}-${s.s}-${s.s}c${s.s * 0.1}-.5 ${s.s * 0.8}-.5 ${s.s}-${s.s}z`}
              fill="#B9A6FF"
              opacity="0.75"
            />
          ))}
        </g>

        <g className="journey-flow">
          {ARCS.map((d, index) => (
            <path
              key={d}
              className="journey-arc"
              style={{ animationDelay: `${index * -0.55}s` }}
              d={d}
              fill="none"
              stroke="url(#journey-path)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          ))}
          {HEADS.map((d, index) => (
            <path
              key={d}
              className="journey-head"
              style={{ animationDelay: `${index * -0.55}s` }}
              d={d}
              fill="url(#journey-path)"
            />
          ))}
        </g>

        <Student />
      </svg>

      <ul className="journey-nodes">
        {NODES.map((node) => {
          const Icon = node.icon
          return (
            <li key={node.id} className="journey-node" style={{ left: node.left, top: node.top }}>
              <div className="journey-node-inner" style={{ animationDelay: node.delay }}>
                <span className="journey-badge">
                  <Icon size={24} strokeWidth={1.9} />
                </span>
                <strong>{node.title}</strong>
                <span className="journey-text">{node.text}</span>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
