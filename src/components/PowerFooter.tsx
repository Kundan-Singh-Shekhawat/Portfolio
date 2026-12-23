import { useEffect, useRef, useState } from 'react'
import { profile, projects } from '../data/profile'
import { useReducedMotion } from '../hooks/useReducedMotion'

type Phase = 'waiting' | 'starting' | 'online' | 'stopping' | 'offline'
const day = '/media/power.jpg'
const night = '/media/power-night.jpg'
const stars = Array.from({ length: 22 }, (_, i) => ({
  x: ((i * 137 + 43) % 997) / 997, y: ((i * 97 + 77) % 331) / 1000,
}))

function Links({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  const shown = links.filter(link => link.href)
  return shown.length ? <div className="footer-column">
    <h3>{title}</h3><ul>{shown.map(link => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul>
  </div> : null
}

export function PowerFooter() {
  const root = useRef<HTMLElement>(null)
  const clip = useRef<HTMLVideoElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const sky = useRef<HTMLCanvasElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const toggle = useRef<() => void>(() => {})
  const reduced = useReducedMotion()
  const [phase, setPhase] = useState<Phase>('waiting')

  useEffect(() => {
    const footer = root.current!, power = button.current!
    let state: Phase = reduced ? 'online' : 'waiting'
    function enter(next: Phase) { state = next; setPhase(next) }
    enter(state)
    if (reduced) {
      footer.dataset.arrived = 'true'
      toggle.current = () => enter(state === 'offline' ? 'online' : 'offline')
      return
    }

    const video = clip.current!, layer = canvas.current!, skyLayer = sky.current!
    const ctx = layer.getContext('2d')!, skyCtx = skyLayer.getContext('2d')!
    let visible = false, arrived = false, loaded = false, disposed = false, failed = false
    let frame = 0, last = 0, clock = 0, flightStart = -1, skyTime = -1
    let width = 0, height = 0, scale = 1, left = 0, top = 0, targetX = 0, targetY = 0
    const phone = matchMedia('(max-width:760px)')
    function measure() {
      const box = footer.getBoundingClientRect(), media = video.getBoundingClientRect(), end = power.getBoundingClientRect()
      width = box.width; height = box.height
      const dpr = Math.min(devicePixelRatio, 2)
      layer.width = Math.round(width*dpr); layer.height = Math.round(height*dpr)
      ctx.setTransform(dpr,0,0,dpr,0,0)
      scale = Math.max(media.width/1920,media.height/1080)
      left = media.left-box.left+(media.width-1920*scale)/2
      top = media.bottom-box.top-1080*scale
      targetX = end.left-box.left+end.width/2; targetY = end.top-box.top+end.height/2
      skyTime = -1
    }
    function fallback() {
      if (disposed) return
      failed = true; video.pause(); video.hidden = true
      enter(state === 'stopping' ? 'offline' : 'online')
    }
    function play() {
      if (visible && !document.hidden) void video.play().catch((error: Error) => {
        if (error.name !== 'AbortError') fallback()
      })
    }
    function start() {
      if (!arrived || !loaded || failed || state !== 'waiting') return
      enter('starting'); video.currentTime = .6; play()
    }
    function ready() { loaded = true; start() }
    function drawFlight(elapsed: number) {
      const t = Math.min(1,elapsed/.78)
      const u = t < .5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2, v = 1-u
      const x0 = left+945*scale, y0 = top+594*scale
      const x = v*v*x0+2*u*v*(Math.min(x0,targetX)-width*.04)+u*u*targetX
      const y = v*v*y0+2*u*v*(targetY+18)+u*u*targetY
      const r = (1.8+2.8*Math.sin(t*Math.PI))*Math.max(.65,scale)
      const glow = ctx.createRadialGradient(x,y,0,x,y,6*r)
      glow.addColorStop(0,'white'); glow.addColorStop(.16,'white'); glow.addColorStop(.3,'rgba(221,234,255,.55)'); glow.addColorStop(1,'transparent')
      ctx.fillStyle = glow; ctx.fillRect(x-6*r,y-6*r,12*r,12*r)
      if (t === 1) { enter('offline'); power.animate([{ '--lit': '.9' },{ '--lit': '0' }], { duration:900 }) }
    }
    function tick(now: number) {
      frame = 0
      clock += last ? Math.min((now-last)/1000,.1) : 0
      last = now
      ctx.clearRect(0,0,width,height)
      const time = video.currentTime
      if (video.readyState >= 2 && !failed) {
        if (phone.matches && skyTime !== time) {
          skyCtx.drawImage(video,0,0,video.videoWidth,Math.max(1,video.videoHeight*.06),0,0,skyLayer.width,skyLayer.height)
          skyTime = time
        }
        if (state === 'starting' && time >= 2.3) { video.pause(); video.currentTime = 2.3; enter('online') }
        if (state === 'online') {
          ctx.save()
          const x = left+806*scale, y = top+505*scale, w = 271*scale, h = 219*scale, band = 52*scale
          ctx.beginPath(); ctx.rect(x,y,w,h); ctx.clip()
          const sweep = y-band+(clock%1.8)/1.8*(h+band)
          const strip = ctx.createLinearGradient(0,sweep,0,sweep+band)
          strip.addColorStop(0,'transparent'); strip.addColorStop(.5,'rgba(255,255,255,.10)'); strip.addColorStop(1,'transparent')
          ctx.globalAlpha = .86+.14*Math.sin(clock*36)
          ctx.fillStyle = strip; ctx.fillRect(x,sweep,w,band); ctx.restore()
        }
        if (state !== 'waiting') {
          const count = 10+Math.round(12*Math.min(1,Math.max(0,(time-2.7)/1.7)))
          stars.slice(0,count).forEach((star,i) => {
            const x = left+star.x*1920*scale, y = top+star.y*1080*scale
            const a = Math.max(0,Math.sin(clock*1.3+i*2.1))
            const r = (.7+1.8*a)*scale
            ctx.fillStyle = 'rgba(255,255,255,'+(a*.65)+')'
            ctx.beginPath(); ctx.moveTo(x,y-r);ctx.lineTo(x+r*.22,y-r*.22);ctx.lineTo(x+r,y);ctx.lineTo(x+r*.22,y+r*.22)
            ctx.lineTo(x,y+r);ctx.lineTo(x-r*.22,y+r*.22);ctx.lineTo(x-r,y);ctx.lineTo(x-r*.22,y-r*.22);ctx.closePath();ctx.fill()
          })
        }
        if (state === 'stopping' && time >= 4.72) {
          if (flightStart < 0) flightStart = clock
          drawFlight(clock-flightStart)
        }
      }
      if (!failed && visible && !document.hidden) frame = requestAnimationFrame(tick)
    }
    function sync() {
      if (!visible || document.hidden) {
        cancelAnimationFrame(frame); frame = 0; last = 0; video.pause(); return
      }
      if (state === 'starting' || (state === 'stopping' && !video.ended)) play()
      if (!frame && !failed) frame = requestAnimationFrame(tick)
    }
    toggle.current = () => {
      if (failed) { enter(state === 'offline' ? 'online' : 'offline'); return }
      if (state === 'online') { enter('stopping'); flightStart = -1; video.currentTime = 2.3; play() }
      else if (state === 'offline') { enter('waiting'); start() }
    }
    const near = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return
      video.src = matchMedia('(max-width:900px)').matches ? '/media/power-mobile.mp4' : '/media/power-desktop.mp4'
      video.load(); near.disconnect()
    }, { rootMargin:'600px' })
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (!arrived && entry.intersectionRatio >= .35) {
        arrived = true; footer.dataset.arrived = 'true'; start()
      }
      sync()
    }, { threshold:[0,.35] })
    const resize = new ResizeObserver(measure)
    resize.observe(footer); resize.observe(power); measure()
    video.addEventListener('loadeddata',ready); video.addEventListener('error',fallback)
    document.addEventListener('visibilitychange',sync)
    near.observe(footer); observer.observe(footer)
    return () => {
      disposed = true; cancelAnimationFrame(frame); observer.disconnect(); near.disconnect(); resize.disconnect()
      document.removeEventListener('visibilitychange',sync)
      video.removeEventListener('loadeddata',ready); video.removeEventListener('error',fallback)
      video.pause(); video.removeAttribute('src'); video.load(); video.hidden = false
      toggle.current = () => {}; delete footer.dataset.arrived
    }
  }, [reduced])

  const offline = phase === 'offline'
  return <footer id="contact" ref={root} data-phase={phase} className="power-footer">
    {!reduced && <canvas ref={sky} className="footer-sky" width="160" height="12" aria-hidden="true" />}
    <div className="footer-media">
      <img loading="lazy" alt="" src={offline ? night : day} />
      {!reduced && <video ref={clip} muted playsInline preload="none" poster={day} aria-hidden="true" />}
    </div>
    <div className="footer-wash" />
    {!reduced && <canvas ref={canvas} className="footer-effects" aria-hidden="true" />}
    <div className="footer-grid">
      <div className="footer-brand">
        <div className="wordmark"><span aria-hidden="true">p</span><button ref={button} type="button" aria-pressed={!offline} aria-label={offline ? 'Turn scene on' : 'Turn scene off'} onClick={() => toggle.current()}>
          <svg viewBox="0 0 50 62" fill="none" stroke="currentColor" strokeWidth="4.6" strokeLinecap="round" aria-hidden="true">
            <path className="power-halo" d="M14.2 22.6 A19 19 0 1 0 35.8 22.6 M25 6.5 V33" />
            <path d="M14.2 22.6 A19 19 0 1 0 35.8 22.6 M25 6.5 V33" />
          </svg>
        </button><span aria-hidden="true">rtfolio</span></div>
        <p>Say hello before you log off.</p><small>© 2026 {profile.name}</small>
      </div>
      <Links title="Explore" links={[...['Projects','About','Skills'].map(label => ({label,href:'#'+label.toLowerCase()})),{label:'Resume',href:profile.resume}]} />
      <Links title="Projects" links={projects.map(p => ({label:p.short,href:'#'+p.id}))} />
      <Links title="Connect" links={profile.contact} />
    </div>
  </footer>
}
