<template>
  <canvas
    ref="canvasRef"
    class="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-85"
  ></canvas>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const canvasRef = ref(null)
let animationFrameId = null
let resizeObserver = null

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  let width = 0
  let height = 0
  let dpr = Math.min(window.devicePixelRatio || 1, 2)

  const updateSize = () => {
    const parent = canvas.parentElement
    width = parent?.clientWidth || window.innerWidth
    height = parent?.clientHeight || window.innerHeight
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.floor(width * dpr)
    canvas.height = Math.floor(height * dpr)
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  updateSize()

  // Color palette matching Lunexa cyber theme
  const palette = [
    { hex: '#00D4FF', rgb: '0, 212, 255' },
    { hex: '#0066FF', rgb: '0, 102, 255' },
    { hex: '#38BDF8', rgb: '56, 189, 248' },
    { hex: '#818CF8', rgb: '129, 140, 248' },
    { hex: '#22D3EE', rgb: '34, 211, 238' }
  ]

  const getTargetCount = () => Math.min(Math.max(Math.floor((width * height) / 11500), 45), 115)

  const createParticle = (x, y) => {
    const color = palette[Math.floor(Math.random() * palette.length)]
    const isHub = Math.random() < 0.16
    const speedFactor = prefersReducedMotion ? 0.15 : 0.65
    return {
      x: x ?? Math.random() * width,
      y: y ?? Math.random() * height,
      vx: (Math.random() - 0.5) * speedFactor,
      vy: (Math.random() - 0.5) * speedFactor,
      baseRadius: isHub ? Math.random() * 1.6 + 2.2 : Math.random() * 1.4 + 0.9,
      color,
      isHub,
      shape: isHub ? (Math.random() < 0.5 ? 'diamond' : 'ring') : 'circle',
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: 0.018 + Math.random() * 0.022
    }
  }

  let particles = Array.from({ length: getTargetCount() }, () => createParticle())
  const pulses = [] // Expanding click/ambient shockwaves
  const dataPackets = [] // Glowing packets traveling along edges

  const handleResize = () => {
    updateSize()
    const target = getTargetCount()
    if (particles.length < target) {
      while (particles.length < target) particles.push(createParticle())
    } else if (particles.length > target) {
      particles.length = target
    }
  }

  window.addEventListener('resize', handleResize)
  if (typeof ResizeObserver !== 'undefined' && canvas.parentElement) {
    resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(canvas.parentElement)
  }

  // Interactive mouse state
  const mouse = { x: -9999, y: -9999, linkRadius: 175, repulseRadius: 95, active: false }

  const handleMouseMove = (e) => {
    const rect = canvas.getBoundingClientRect()
    const mx = e.clientX - rect.left
    const my = e.clientY - rect.top
    if (mx >= 0 && mx <= width && my >= 0 && my <= height) {
      mouse.x = mx
      mouse.y = my
      mouse.active = true
    } else {
      mouse.active = false
    }
  }

  const handleMouseLeave = () => {
    mouse.active = false
    mouse.x = -9999
    mouse.y = -9999
  }

  const handleClick = (e) => {
    const rect = canvas.getBoundingClientRect()
    const cx = e.clientX - rect.left
    const cy = e.clientY - rect.top
    if (cx >= 0 && cx <= width && cy >= 0 && cy <= height) {
      pulses.push({ x: cx, y: cy, radius: 4, maxRadius: 220, alpha: 0.55 })
    }
  }

  window.addEventListener('mousemove', handleMouseMove, { passive: true })
  window.addEventListener('mouseleave', handleMouseLeave)
  window.addEventListener('click', handleClick, { passive: true })

  const maxLinkDist = 145

  const drawDiamond = (x, y, r) => {
    ctx.beginPath()
    ctx.moveTo(x, y - r * 1.4)
    ctx.lineTo(x + r * 1.4, y)
    ctx.lineTo(x, y + r * 1.4)
    ctx.lineTo(x - r * 1.4, y)
    ctx.closePath()
  }

  const draw = () => {
    ctx.clearRect(0, 0, width, height)

    // Update & draw shockwave pulses
    for (let i = pulses.length - 1; i >= 0; i--) {
      const wave = pulses[i]
      wave.radius += 4.5
      wave.alpha *= 0.955
      if (wave.alpha < 0.02 || wave.radius >= wave.maxRadius) {
        pulses.splice(i, 1)
        continue
      }
      ctx.beginPath()
      ctx.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(0, 212, 255, ${wave.alpha})`
      ctx.lineWidth = 1.2
      ctx.stroke()
    }

    // Update particles & draw connections
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i]
      p.x += p.vx
      p.y += p.vy
      p.pulse += p.pulseSpeed

      if (p.x < -10) p.x = width + 10
      if (p.x > width + 10) p.x = -10
      if (p.y < -10) p.y = height + 10
      if (p.y > height + 10) p.y = -10

      // Mouse gentle repulsion near cursor
      if (mouse.active) {
        const dx = mouse.x - p.x
        const dy = mouse.y - p.y
        const dist = Math.hypot(dx, dy)

        if (dist < mouse.repulseRadius && dist > 0.001) {
          const force = (mouse.repulseRadius - dist) / mouse.repulseRadius
          p.x -= (dx / dist) * force * 1.8
          p.y -= (dy / dist) * force * 1.8
        }

        // Cursor-to-particle luminous neural link
        if (dist < mouse.linkRadius) {
          const alpha = (1 - dist / mouse.linkRadius) * 0.45
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(mouse.x, mouse.y)
          ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`
          ctx.lineWidth = 0.9
          ctx.stroke()
        }
      }

      // Particle-to-particle network links
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j]
        const dx = p.x - p2.x
        const dy = p.y - p2.y
        const distSq = dx * dx + dy * dy

        if (distSq < maxLinkDist * maxLinkDist) {
          const distance = Math.sqrt(distSq)
          const alpha = (1 - distance / maxLinkDist) * 0.3
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(p2.x, p2.y)
          ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`
          ctx.lineWidth = p.isHub && p2.isHub ? 1.1 : 0.75
          ctx.stroke()

          // Occasionally spawn a data packet along a hub connection
          if (!prefersReducedMotion && dataPackets.length < 10 && (p.isHub || p2.isHub) && Math.random() < 0.0007) {
            dataPackets.push({
              from: p,
              to: p2,
              t: 0,
              speed: 0.015 + Math.random() * 0.02
            })
          }
        }
      }
    }

    // Draw particles on top of lines
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i]
      const r = Math.max(0.6, p.baseRadius + Math.sin(p.pulse) * 0.45)

      ctx.save()
      ctx.shadowBlur = p.isHub ? 14 : 8
      ctx.shadowColor = p.color.hex
      ctx.fillStyle = p.color.hex

      if (p.shape === 'diamond') {
        drawDiamond(p.x, p.y, r)
        ctx.fill()
      } else if (p.shape === 'ring') {
        ctx.beginPath()
        ctx.arc(p.x, p.y, r * 1.35, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(${p.color.rgb}, 0.85)`
        ctx.lineWidth = 1.1
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(p.x, p.y, r * 0.5, 0, Math.PI * 2)
        ctx.fill()
      } else {
        ctx.beginPath()
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.restore()
    }

    // Update & draw traveling data packets
    for (let i = dataPackets.length - 1; i >= 0; i--) {
      const pkt = dataPackets[i]
      pkt.t += pkt.speed
      if (pkt.t >= 1) {
        dataPackets.splice(i, 1)
        continue
      }
      const x = pkt.from.x + (pkt.to.x - pkt.from.x) * pkt.t
      const y = pkt.from.y + (pkt.to.y - pkt.from.y) * pkt.t

      ctx.save()
      ctx.beginPath()
      ctx.arc(x, y, 2.2, 0, Math.PI * 2)
      ctx.fillStyle = '#FFFFFF'
      ctx.shadowBlur = 12
      ctx.shadowColor = '#00D4FF'
      ctx.fill()
      ctx.restore()
    }

    animationFrameId = requestAnimationFrame(draw)
  }

  draw()

  onBeforeUnmount(() => {
    window.removeEventListener('resize', handleResize)
    window.removeEventListener('mousemove', handleMouseMove)
    window.removeEventListener('mouseleave', handleMouseLeave)
    window.removeEventListener('click', handleClick)
    if (resizeObserver) resizeObserver.disconnect()
    if (animationFrameId) cancelAnimationFrame(animationFrameId)
  })
})
</script>
