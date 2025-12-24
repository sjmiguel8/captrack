"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { TrendingUp, Plane, Activity } from "lucide-react"

export function JetStats() {
  const [stats, setStats] = useState({
    totalFlights: 0,
    activeNow: 0,
    avgAltitude: 0,
  })

  useEffect(() => {
    // Simulate real-time stats updates
    const interval = setInterval(() => {
      setStats({
        totalFlights: Math.floor(Math.random() * 50) + 450,
        activeNow: Math.floor(Math.random() * 15) + 12,
        avgAltitude: Math.floor(Math.random() * 5000) + 38000,
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="absolute top-6 left-6 flex gap-3">
      <Card className="bg-card/95 backdrop-blur-sm border-border p-4">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 p-2 rounded-lg">
            <TrendingUp className="w-5 h-5 text-chart-1" />
          </div>
          <div>
            <div className="text-2xl font-bold">{stats.totalFlights}</div>
            <div className="text-xs text-muted-foreground">Flights Today</div>
          </div>
        </div>
      </Card>

      <Card className="bg-card/95 backdrop-blur-sm border-border p-4">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 p-2 rounded-lg">
            <Activity className="w-5 h-5 text-chart-2" />
          </div>
          <div>
            <div className="text-2xl font-bold">{stats.activeNow}</div>
            <div className="text-xs text-muted-foreground">Active Now</div>
          </div>
        </div>
      </Card>

      <Card className="bg-card/95 backdrop-blur-sm border-border p-4">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 p-2 rounded-lg">
            <Plane className="w-5 h-5 text-chart-3" />
          </div>
          <div>
            <div className="text-2xl font-bold">{stats.avgAltitude.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground">Avg Altitude (ft)</div>
          </div>
        </div>
      </Card>
    </div>
  )
}
