"use client"

import { useEffect, useState } from "react"
import { MapContainer } from "@/components/map-container"
import { JetList } from "@/components/jet-list"
import { JetStats } from "@/components/jet-stats"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { Plane, Grid3x3 } from "lucide-react"
import Link from "next/link"

export function JetTracker() {
  const [selectedJet, setSelectedJet] = useState<string | null>(null)
  const [activeJets, setActiveJets] = useState(0)

  useEffect(() => {
    const updateActiveCount = () => {
      setActiveJets(Math.floor(Math.random() * 8) + 10)
    }

    updateActiveCount()
    const interval = setInterval(updateActiveCount, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/40 bg-background/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-2.5 rounded-2xl shadow-lg">
              <Plane className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">Celebrity Jet Tracker</h1>
              <p className="text-sm text-muted-foreground">Real-time private jet tracking</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-8 mr-4">
              <div className="text-center">
                <div className="text-2xl font-semibold tabular-nums">{activeJets}</div>
                <div className="text-xs text-muted-foreground">Active Now</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-semibold tabular-nums">50</div>
                <div className="text-xs text-muted-foreground">Total Tracked</div>
              </div>
            </div>
            <Link href="/browse">
              <Button variant="outline" className="gap-2 rounded-xl bg-transparent">
                <Grid3x3 className="w-4 h-4" />
                Browse All
              </Button>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex h-[calc(100vh-89px)]">
        <aside className="w-96 border-r border-border/40 bg-muted/30 overflow-y-auto">
          <JetList selectedJet={selectedJet} onSelectJet={setSelectedJet} />
        </aside>

        {/* Map */}
        <main className="flex-1 relative">
          <MapContainer selectedJet={selectedJet} />
          <JetStats />
        </main>
      </div>
    </div>
  )
}
