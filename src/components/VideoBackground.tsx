'use client'
import { useEffect, useId, useRef } from 'react'

export default function VideoBackground() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current!, g = cv.getContext('2d')!
    let W = 0, H = 0, id = 0
    const rnd = (i: number) => { const x = Math.sin(i * 127.1) * 43758.5453; return x - Math.floor(x) }
    const size = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2)
      W = cv.clientWidth; H = cv.clientHeight
      cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0)
    }
    const glow = (x: number, y: number, r: number, c: string) => {
      const q = g.createRadialGradient(x, y, 0, x, y, r)
      q.addColorStop(0, c); q.addColorStop(1, c.replace(/[\d.]+\)$/, '0)'))
      g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2)
    }
    const turbine = (x: number, y: number, h: number, a: number) => {
      g.fillStyle = 'rgba(215,248,255,.55)'
      g.beginPath(); g.moveTo(x - h * .025, y); g.lineTo(x - h * .008, y - h); g.lineTo(x + h * .008, y - h); g.lineTo(x + h * .025, y); g.fill()
      for (let k = 0; k < 3; k++) {
        g.save(); g.translate(x, y - h); g.rotate(a + (k * Math.PI * 2) / 3)
        g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(h * .07, -h * .18, 0, -h * .55); g.quadraticCurveTo(-h * .015, -h * .2, 0, 0); g.fill(); g.restore()
      }
    }
    const draw = (t: number) => {
      g.globalAlpha = 1
      // paler sky in the light theme so its dark text stays readable
      const L = document.documentElement.getAttribute('data-theme') === 'light'
      const sky = g.createLinearGradient(0, 0, 0, H)
      sky.addColorStop(0, L ? '#cfe8f6' : '#021c3a'); sky.addColorStop(.5, L ? '#e4f4fb' : '#04537a'); sky.addColorStop(.82, L ? '#d3f0f4' : '#078ca6'); sky.addColorStop(1, L ? '#b4d8e6' : '#043a55')
      g.fillStyle = sky; g.fillRect(0, 0, W, H)
      g.globalAlpha = .5 // faint graphics, sky stays as it was
      glow(W * .86, H * .2, W * .38, `rgba(120,235,255,${.34 + .06 * Math.sin(t)})`)
      glow(W * (.12 + .04 * Math.sin(t * .3)), H * .65, W * .4, 'rgba(20,130,255,.3)')
      g.lineWidth = 1
      for (let k = 1; k <= 3; k++) {
        g.strokeStyle = `rgba(160,240,255,${.22 / k})`
        g.beginPath(); g.arc(W * .86, H * .2, 45 + k * 34 + 5 * Math.sin(t + k), t * .2 * k, t * .2 * k + 4.6); g.stroke()
      }
      glow(W * .86, H * .2, 60, 'rgba(235,255,255,.95)')
      // microgrid nodes
      const pts = Array.from({ length: 70 }, (_, i) => ({
        x: rnd(i + 1) * W + 18 * Math.sin(t * .4 + i), y: rnd(i + 99) * H * .72 + 14 * Math.cos(t * .5 + i),
      }))
      pts.forEach((a, i) => {
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < 140) { g.strokeStyle = `rgba(150,230,255,${.22 * (1 - d / 140)})`; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke() }
        }
        g.fillStyle = `rgba(210,250,255,${.35 + .35 * Math.sin(t * 2 + i)})`
        g.beginPath(); g.arc(a.x, a.y, 1.8, 0, 7); g.fill()
      })
      // energy waves with travelling light
      const colors = ['90,225,255', '60,160,255', '190,245,80', '120,255,225', '90,200,255']
      colors.forEach((c, k) => {
        const f = (x: number) => H * (.68 + k * .035) + Math.sin(x / (170 + k * 30) + t * (.7 + k * .12) + k) * (38 - k * 3) + Math.sin(x / 67 - t + k * 2) * 7
        const line = (w: number, al: number) => {
          g.strokeStyle = `rgba(${c},${al})`; g.lineWidth = w; g.beginPath()
          for (let x = 0; x <= W + 8; x += 8) x ? g.lineTo(x, f(x)) : g.moveTo(x, f(x))
          g.stroke()
        }
        line(9, .07); line(1.6, .65)
        for (let n = 0; n < 2; n++) {
          const x = ((t * (90 + k * 25) + n * W * .55 + k * 260) % (W + 200)) - 100
          glow(x, f(x), 26, `rgba(${c},.95)`)
        }
      })
      // hills and turbines
      const hill = (base: number, amp: number, fill: string) => {
        g.globalAlpha = 1; g.fillStyle = fill; g.beginPath(); g.moveTo(0, H)
        for (let x = 0; x <= W + 10; x += 10) g.lineTo(x, H * base + Math.sin(x / 260 + base * 20) * amp)
        g.lineTo(W, H); g.fill(); g.globalAlpha = .5
      }
      hill(.855, 4, L ? 'rgba(160,203,222,.95)' : 'rgba(3,58,88,.92)')
      // below 1280px the turbines are drawn with the cell in its own scene, on one ground line
      const spots = window.innerWidth < 1280 ? [] : [[.05, .2], [.11, .13], [.935, .23], [.98, .15]]
      spots.forEach(([x, h], i) => turbine(W * x, H * .865, H * h, t * (1.1 + i * .15) + i))
      hill(.95, 14, L ? '#8fbdd3' : '#022a44')
    }
    size()
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const loop = (ms: number) => { draw(ms / 1000); id = requestAnimationFrame(loop) }
    const resize = () => { size(); if (still) draw(0) }
    window.addEventListener('resize', resize)
    const themeWatch = new MutationObserver(() => { if (still) draw(0) })
    themeWatch.observe(document.documentElement, { attributeFilter: ['data-theme'] })
    if (still) draw(0); else id = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(id); window.removeEventListener('resize', resize); themeWatch.disconnect() }
  }, [])
  return (
    <>
      <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 h-screen w-screen" />
      {/* small screens: same ground line as the wide layout, centred, behind the content */}
      <HydrogenCell scene className="fixed bottom-[calc(13.5vh-min(3.9vw,2.93vh))] left-1/2 w-[min(100vw,75vh)] -translate-x-1/2 xl:hidden" />
      <HydrogenCell className="fixed bottom-[13.5vh] right-[6vw] hidden w-[min(350px,25vw)] xl:block" />
    </>
  )
}

export function HydrogenCell({ className, scene = false }: { className: string; scene?: boolean }) {
  // unique ids: the page renders one copy for wide screens and one for small screens
  const id = useId()
  const bulb = 'bulb' + id
  const cutout = 'cutout' + id
  const wire = 'M272,153 V106 Q272,91 290,91 H690 Q706,91 706,108 V152'
  return (
    <div aria-hidden className={`pointer-events-none opacity-50 ${className}`}>
        <svg viewBox={scene ? '-93 -30 1100 600' : '9 0 897 530'} className="block w-full overflow-visible">
          <defs>
            <radialGradient id={bulb}><stop offset="0" stopColor="#ffd86b" stopOpacity=".9" /><stop offset="1" stopColor="#ff9a1f" stopOpacity="0" /></radialGradient>
            <clipPath id={cutout}>
              <polygon points="163,182 250,148 720,148 752,178 746,300 734,528 196,524 184,380" />
              <rect x="262" y="90" width="21" height="66" />
              <rect x="270" y="82" width="438" height="19" rx="9" />
              <rect x="696" y="90" width="21" height="66" />
              <rect x="489" y="60" width="27" height="38" />
              <circle cx="502" cy="40" r="28" />
            </clipPath>
          </defs>
          {/* small screens: turbines and ground share the cell's baseline (y = 527) */}
          {scene && (
            <>
              {[[10, 330], [125, 220], [890, 350]].map(([x, h], i) => (
                <g key={'t' + i} transform={`translate(${x} 527)`} fill="#d7f8ff">
                  <path d={`M${-h * 0.025},0 L${-h * 0.008},${-h} H${h * 0.008} L${h * 0.025},0 Z`} />
                  <g transform={`translate(0 ${-h})`}>
                    <g>
                      {[0, 120, 240].map((a) => (
                        <path key={a} transform={`rotate(${a})`} d={`M0,0 Q${h * 0.07},${-h * 0.18} 0,${-h * 0.5} Q${-h * 0.015},${-h * 0.2} 0,0 Z`} />
                      ))}
                      <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur={`${5 + i}s`} repeatCount="indefinite" />
                    </g>
                  </g>
                </g>
              ))}
              <rect x="-600" y="525" width="2100" height="45" fill="#043a55" />
            </>
          )}
          <ellipse cx="460" cy="527" rx="320" ry="14" fill="rgba(0,10,30,.55)" />
          <image href="/media/hydride-cell.jpg" width="897" height="553" clipPath={`url(#${cutout})`} />
          <g className="motion-reduce:hidden">
          <circle cx="502" cy="40" r="75" fill={`url(#${bulb})`}>
            <animate attributeName="opacity" values=".15;.9;.15" dur="2s" repeatCount="indefinite" />
          </circle>
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={'e' + i} r="9" fill="#eaffc2" stroke="#9dff4f" strokeWidth="5">
              <animateMotion path={wire} dur="3s" begin={`-${i * 0.6}s`} repeatCount="indefinite" />
            </circle>
          ))}
          {[200, 245, 300, 350, 400, 445].map((y, i) => (
            <circle key={'h' + i} r="8" fill="#5ff0ff">
              <animateMotion path={`M700,${y} H430`} dur={`${2.4 + (i % 3) * 0.5}s`} begin={`-${i * 0.7}s`} repeatCount="indefinite" />
              <animate attributeName="opacity" values="0;1;1;0" dur={`${2.4 + (i % 3) * 0.5}s`} begin={`-${i * 0.7}s`} repeatCount="indefinite" />
            </circle>
          ))}
          {[770, 815, 860, 795, 845].map((x, i) => (
            <circle key={'b' + i} r={11 + (i % 3) * 5} fill="rgba(200,245,255,.18)" stroke="#dffaff" strokeWidth="3">
              <animateMotion path={`M${x - 20},450 q30,-110 0,-220 t10,-180`} dur="4s" begin={`-${i * 0.8}s`} repeatCount="indefinite" />
              <animate attributeName="opacity" values="0;1;1;0" dur="4s" begin={`-${i * 0.8}s`} repeatCount="indefinite" />
            </circle>
          ))}
          </g>
        </svg>
      </div>
  )
}
