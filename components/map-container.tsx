"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { getCelebrityJets } from "@/lib/jet-data"
import { ZoomIn, ZoomOut, Maximize2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface MapContainerProps {
  selectedJet: string | null
}

export function MapContainer({ selectedJet }: MapContainerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const jets = getCelebrityJets()

  // Convert lat/lng to canvas coordinates
  const projectToCanvas = (lat: number, lng: number, width: number, height: number) => {
    const x = ((lng + 180) / 360) * width
    const y = ((90 - lat) / 180) * height
    return { x, y }
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const updateCanvasSize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
      drawMap()
    }

    const drawMap = () => {
      const width = canvas.offsetWidth
      const height = canvas.offsetHeight

      // Clear canvas
      ctx.fillStyle = "oklch(0.145 0 0)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.save()
      ctx.translate(pan.x, pan.y)
      ctx.scale(zoom, zoom)

      // Draw world map outline (simplified continents)
      ctx.strokeStyle = "oklch(0.269 0 0)"
      ctx.lineWidth = 1 / zoom
      ctx.beginPath()

      // Simplified world map paths
      const continents = [
        // North America
        [
          [40, -100],
          [50, -120],
          [60, -140],
          [70, -160],
          [65, -170],
          [55, -130],
          [45, -125],
          [35, -115],
          [30, -105],
          [25, -95],
          [20, -85],
          [25, -80],
          [30, -75],
        ],
        // South America
        [
          [10, -80],
          [0, -75],
          [-10, -70],
          [-20, -65],
          [-30, -70],
          [-40, -70],
          [-50, -70],
          [-55, -68],
          [-30, -60],
          [-10, -55],
          [0, -60],
        ],
        // Europe
        [
          [35, -10],
          [40, 0],
          [50, 10],
          [60, 20],
          [70, 30],
          [65, 25],
          [55, 20],
          [45, 10],
          [40, 5],
        ],
        // Africa
        [
          [35, 0],
          [30, 10],
          [20, 20],
          [10, 30],
          [0, 35],
          [-10, 35],
          [-20, 30],
          [-30, 25],
          [-35, 20],
          [-30, 15],
          [-20, 10],
          [-10, 5],
          [0, 0],
          [10, -5],
          [20, -10],
          [30, -5],
        ],
        // Asia
        [
          [70, 60],
          [60, 80],
          [50, 100],
          [40, 110],
          [30, 120],
          [20, 130],
          [40, 140],
          [50, 150],
          [60, 140],
          [65, 120],
          [70, 100],
          [75, 80],
        ],
        // Australia
        [
          [-10, 120],
          [-20, 130],
          [-30, 140],
          [-35, 145],
          [-40, 145],
          [-35, 135],
          [-25, 125],
          [-15, 115],
        ],
      ]

      continents.forEach((continent) => {
        ctx.beginPath()
        continent.forEach(([lat, lng], i) => {
          const pos = projectToCanvas(lat, lng, width, height)
          if (i === 0) ctx.moveTo(pos.x, pos.y)
          else ctx.lineTo(pos.x, pos.y)
        })
        ctx.closePath()
        ctx.stroke()
        ctx.fillStyle = "oklch(0.18 0 0)"
        ctx.fill()
      })

      // Draw flight paths (sample curved paths between random points)
      ctx.strokeStyle = "oklch(0.6 0.15 265 / 0.3)"
      ctx.lineWidth = 1.5 / zoom

      jets.slice(0, 8).forEach((jet) => {
        if (!jet.isActive) return

        const start = projectToCanvas(jet.currentLat, jet.currentLng, width, height)
        const end = projectToCanvas(
          jet.destinationLat || jet.currentLat + 10,
          jet.destinationLng || jet.currentLng + 15,
          width,
          height,
        )

        // Draw curved path
        ctx.beginPath()
        ctx.moveTo(start.x, start.y)
        const midX = (start.x + end.x) / 2
        const midY = (start.y + end.y) / 2 - 50
        ctx.quadraticCurveTo(midX, midY, end.x, end.y)
        ctx.stroke()
      })

      // Draw jet markers
      jets.forEach((jet) => {
        const pos = projectToCanvas(jet.currentLat, jet.currentLng, width, height)
        const isSelected = selectedJet === jet.tailNumber

        // Draw marker
        ctx.save()
        ctx.translate(pos.x, pos.y)
        ctx.rotate(((jet.heading || 0) * Math.PI) / 180)

        // Plane icon
        ctx.fillStyle = jet.isActive ? (isSelected ? "oklch(0.7 0.2 145)" : "oklch(0.6 0.15 265)") : "oklch(0.4 0 0)"

        ctx.beginPath()
        ctx.moveTo(0, -8 / zoom)
        ctx.lineTo(-3 / zoom, 4 / zoom)
        ctx.lineTo(0, 2 / zoom)
        ctx.lineTo(3 / zoom, 4 / zoom)
        ctx.closePath()
        ctx.fill()

        // Glow effect for active jets
        if (jet.isActive) {
          ctx.shadowColor = "oklch(0.6 0.15 265)"
          ctx.shadowBlur = 15 / zoom
          ctx.fill()
          ctx.shadowBlur = 0
        }

        ctx.restore()

        // Draw label for selected jet
        if (isSelected) {
          ctx.fillStyle = "oklch(0.985 0 0)"
          ctx.font = `bold ${11 / zoom}px sans-serif`
          ctx.textAlign = "center"
          ctx.fillText(jet.owner, pos.x, pos.y - 15 / zoom)
          ctx.font = `${9 / zoom}px sans-serif`
          ctx.fillStyle = "oklch(0.7 0 0)"
          ctx.fillText(jet.tailNumber, pos.x, pos.y - 5 / zoom)
        }
      })

      ctx.restore()
    }

    updateCanvasSize()
    window.addEventListener("resize", updateCanvasSize)

    // Animation loop for moving jets
    const animate = () => {
      drawMap()
      requestAnimationFrame(animate)
    }
    animate()

    return () => window.removeEventListener("resize", updateCanvasSize)
  }, [zoom, pan, selectedJet, jets])

  // Mouse handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      })
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    const delta = e.deltaY * -0.001
    setZoom((prev) => Math.min(Math.max(0.5, prev + delta), 3))
  }

  return (
    <div className="relative w-full h-full bg-background">
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
      />

      {/* Map Controls */}
      <div className="absolute bottom-6 right-6 flex flex-col gap-2">
        <Button size="icon" variant="secondary" onClick={() => setZoom((prev) => Math.min(prev + 0.2, 3))}>
          <ZoomIn className="w-4 h-4" />
        </Button>
        <Button size="icon" variant="secondary" onClick={() => setZoom((prev) => Math.max(prev - 0.2, 0.5))}>
          <ZoomOut className="w-4 h-4" />
        </Button>
        <Button
          size="icon"
          variant="secondary"
          onClick={() => {
            setZoom(1)
            setPan({ x: 0, y: 0 })
          }}
        >
          <Maximize2 className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
